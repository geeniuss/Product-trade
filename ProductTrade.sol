// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title ProductTrade
 * @dev Marketplace for buying and selling apps with NFT proof of ownership
 */
contract ProductTrade is ERC721, Ownable, ReentrancyGuard {
    
    uint256 private _tokenIdCounter;
    uint256 public constant LISTING_FEE = 5 * 10**6; // 5 USDC (6 decimals)
    uint256 public constant PURCHASE_FEE_PERCENT = 10; // 10%
    uint256 public constant LOCKUP_DURATION = 1 hours;
    
    address public usdcToken; // USDC contract address on Base
    address public feeCollector;
    
    struct Product {
        uint256 tokenId;
        address seller;
        uint256 price;
        string encryptedCredentials; // IPFS hash of encrypted credentials
        string productUrl;
        string description;
        uint256 listingExpiry;
        bool isActive;
        string metadataHash; // IPFS hash for product metadata
    }
    
    struct Escrow {
        address buyer;
        address seller;
        uint256 amount;
        uint256 releaseTime;
        bool isReleased;
        uint256 productTokenId;
    }
    
    mapping(uint256 => Product) public products;
    mapping(uint256 => Escrow) public escrows;
    mapping(address => uint256[]) public userListings;
    mapping(address => uint256[]) public userPurchases;
    
    event ProductListed(
        uint256 indexed tokenId,
        address indexed seller,
        uint256 price,
        uint256 expiry
    );
    
    event ProductPurchased(
        uint256 indexed tokenId,
        address indexed buyer,
        address indexed seller,
        uint256 price,
        uint256 escrowId
    );
    
    event EscrowReleased(
        uint256 indexed escrowId,
        address indexed seller,
        uint256 amount
    );
    
    event ProductDelisted(uint256 indexed tokenId);
    
    constructor(
        address _usdcToken,
        address _feeCollector
    ) ERC721("ProductTrade Proof", "PTP") Ownable(msg.sender) {
        usdcToken = _usdcToken;
        feeCollector = _feeCollector;
    }
    
    /**
     * @dev List a product for sale
     * @param price Product price in USDC
     * @param encryptedCredentials IPFS hash of encrypted credentials
     * @param productUrl URL of the product
     * @param description Product description
     * @param durationDays Listing duration in days
     * @param metadataHash IPFS hash of product metadata
     */
    function listProduct(
        uint256 price,
        string memory encryptedCredentials,
        string memory productUrl,
        string memory description,
        uint256 durationDays,
        string memory metadataHash
    ) external nonReentrant returns (uint256) {
        require(price > 0, "Price must be greater than 0");
        require(durationDays > 0 && durationDays <= 365, "Invalid duration");
        
        // Transfer listing fee from seller
        IERC20(usdcToken).transferFrom(msg.sender, feeCollector, LISTING_FEE);
        
        // Mint NFT proof to seller
        uint256 tokenId = _tokenIdCounter++;
        _safeMint(msg.sender, tokenId);
        
        // Create product listing
        uint256 expiry = block.timestamp + (durationDays * 1 days);
        products[tokenId] = Product({
            tokenId: tokenId,
            seller: msg.sender,
            price: price,
            encryptedCredentials: encryptedCredentials,
            productUrl: productUrl,
            description: description,
            listingExpiry: expiry,
            isActive: true,
            metadataHash: metadataHash
        });
        
        userListings[msg.sender].push(tokenId);
        
        emit ProductListed(tokenId, msg.sender, price, expiry);
        
        return tokenId;
    }
    
    /**
     * @dev Purchase a product
     * @param tokenId Product token ID
     */
    function purchaseProduct(uint256 tokenId) external nonReentrant returns (uint256) {
        Product storage product = products[tokenId];
        
        require(product.isActive, "Product not active");
        require(block.timestamp < product.listingExpiry, "Listing expired");
        require(msg.sender != product.seller, "Cannot buy own product");
        
        uint256 totalAmount = product.price;
        uint256 fee = (totalAmount * PURCHASE_FEE_PERCENT) / 100;
        uint256 sellerAmount = totalAmount - fee;
        
        // Transfer total amount + purchase fee (5 USDC) from buyer
        IERC20(usdcToken).transferFrom(
            msg.sender,
            address(this),
            totalAmount
        );
        
        // Transfer purchase NFT fee
        IERC20(usdcToken).transferFrom(
            msg.sender,
            feeCollector,
            LISTING_FEE
        );
        
        // Transfer marketplace fee
        IERC20(usdcToken).transfer(feeCollector, fee);
        
        // Create escrow
        uint256 escrowId = _tokenIdCounter++;
        escrows[escrowId] = Escrow({
            buyer: msg.sender,
            seller: product.seller,
            amount: sellerAmount,
            releaseTime: block.timestamp + LOCKUP_DURATION,
            isReleased: false,
            productTokenId: tokenId
        });
        
        // Mint purchase proof NFT to buyer
        _safeMint(msg.sender, escrowId);
        
        userPurchases[msg.sender].push(tokenId);
        
        emit ProductPurchased(tokenId, msg.sender, product.seller, totalAmount, escrowId);
        
        return escrowId;
    }
    
    /**
     * @dev Release escrowed funds to seller after lockup period
     * @param escrowId Escrow ID
     */
    function releaseEscrow(uint256 escrowId) external nonReentrant {
        Escrow storage escrow = escrows[escrowId];
        
        require(!escrow.isReleased, "Escrow already released");
        require(block.timestamp >= escrow.releaseTime, "Lockup period not ended");
        require(
            msg.sender == escrow.buyer || msg.sender == escrow.seller,
            "Not authorized"
        );
        
        escrow.isReleased = true;
        
        // Deactivate product
        uint256 productTokenId = escrow.productTokenId;
        products[productTokenId].isActive = false;
        
        // Transfer funds to seller
        IERC20(usdcToken).transfer(escrow.seller, escrow.amount);
        
        emit EscrowReleased(escrowId, escrow.seller, escrow.amount);
        emit ProductDelisted(productTokenId);
    }
    
    /**
     * @dev Delist a product (seller only)
     * @param tokenId Product token ID
     */
    function delistProduct(uint256 tokenId) external {
        Product storage product = products[tokenId];
        
        require(product.seller == msg.sender, "Not the seller");
        require(product.isActive, "Product already delisted");
        
        product.isActive = false;
        
        emit ProductDelisted(tokenId);
    }
    
    /**
     * @dev Get all active products
     */
    function getActiveProducts() external view returns (Product[] memory) {
        uint256 activeCount = 0;
        
        // Count active products
        for (uint256 i = 0; i < _tokenIdCounter; i++) {
            if (products[i].isActive && block.timestamp < products[i].listingExpiry) {
                activeCount++;
            }
        }
        
        // Create array of active products
        Product[] memory activeProducts = new Product[](activeCount);
        uint256 index = 0;
        
        for (uint256 i = 0; i < _tokenIdCounter; i++) {
            if (products[i].isActive && block.timestamp < products[i].listingExpiry) {
                activeProducts[index] = products[i];
                index++;
            }
        }
        
        return activeProducts;
    }
    
    /**
     * @dev Get user's listings
     */
    function getUserListings(address user) external view returns (uint256[] memory) {
        return userListings[user];
    }
    
    /**
     * @dev Get user's purchases
     */
    function getUserPurchases(address user) external view returns (uint256[] memory) {
        return userPurchases[user];
    }
    
    /**
     * @dev Update fee collector address
     */
    function setFeeCollector(address _feeCollector) external onlyOwner {
        feeCollector = _feeCollector;
    }
}

interface IERC20 {
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
    function transfer(address to, uint256 amount) external returns (bool);
}

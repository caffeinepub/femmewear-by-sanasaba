import Map "mo:core/Map";
import Set "mo:core/Set";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Text "mo:core/Text";
import List "mo:core/List";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import Nat64 "mo:core/Nat64";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Types
  type ProductId = Nat64;
  type Size = Text;

  type ProductCategory = {
    #lingerie;
    #nightsuit;
    #undergarment;
    #other;
  };

  type Product = {
    id : ProductId;
    name : Text;
    description : Text;
    price : Nat;
    category : ProductCategory;
    imageUrl : Text;
    sizesAvailable : [Size];
    inStock : Bool;
    isFeatured : Bool;
    isNewArrival : Bool;
    createdAt : Time.Time;
  };

  public type UserProfile = {
    name : Text;
    email : Text;
    shippingAddress : Text;
  };

  module Product {
    public func compare(product1 : Product, product2 : Product) : Order.Order {
      if (product1.id < product2.id) { #less } else if (product1.id > product2.id) {
        #greater;
      } else { #equal };
    };
  };

  var nextProductId : ProductId = 1;

  // State
  let products = Map.empty<ProductId, Product>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Helper for next product id
  func getNextProductId() : ProductId {
    let currentId = nextProductId;
    nextProductId += 1;
    currentId;
  };

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Core Functionality
  public shared ({ caller }) func addProduct(productInput : Product) : async ProductId {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add products");
    };

    let productId = getNextProductId();
    let product : Product = {
      productInput with
      id = productId;
      createdAt = Time.now();
    };
    products.add(productId, product);
    productId;
  };

  public shared ({ caller }) func updateProduct(productId : ProductId, productInput : Product) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };

    if (not products.containsKey(productId)) { Runtime.trap("Product not found") };

    let updatedProduct : Product = {
      productInput with
      id = productId;
      createdAt = Time.now();
    };
    products.add(productId, updatedProduct);
  };

  public shared ({ caller }) func deleteProduct(productId : ProductId) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete products");
    };

    if (not products.containsKey(productId)) { Runtime.trap("Product not found") };

    products.remove(productId);
  };

  // Queries - Public access (no authorization needed)
  public query func getProductById(productId : ProductId) : async Product {
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public query func getAllProducts() : async [Product] {
    products.values().toArray().sort();
  };

  public query func getProductsByCategory(category : ProductCategory) : async [Product] {
    let productList = List.empty<Product>();
    for (product in products.values()) {
      if (product.category == category) {
        productList.add(product);
      };
    };
    productList.toArray();
  };

  public query func getFeaturedProducts() : async [Product] {
    let productList = List.empty<Product>();
    for (product in products.values()) {
      if (product.isFeatured) { productList.add(product) };
    };
    productList.toArray();
  };

  public query func getNewArrivals() : async [Product] {
    let productList = List.empty<Product>();
    for (product in products.values()) {
      if (product.isNewArrival) { productList.add(product) };
    };
    productList.toArray();
  };

  public query func searchProducts(searchTerm : Text) : async [Product] {
    let productList = List.empty<Product>();
    for (product in products.values()) {
      if (product.name.toLower().contains(#text(searchTerm.toLower())) or product.description.toLower().contains(#text(searchTerm.toLower()))) {
        productList.add(product);
      };
    };
    productList.toArray();
  };

  func addSampleProduct(product : Product) {
    let productId = getNextProductId();
    let newProduct : Product = {
      product with
      id = productId;
      createdAt = Time.now();
    };
    products.add(productId, newProduct);
  };

  // Public seeding - only runs when store is empty, safe for anonymous callers
  public shared func seedSampleProducts() : async () {
    if (products.isEmpty()) {
      addSampleProduct({
        id = 0;
        name = "Classic Lace Lingerie Set";
        description = "Elegant black lace lingerie set for a classic look.";
        price = 4999;
        category = #lingerie;
        imageUrl = "/assets/generated/product-lingerie-1.dim_400x500.jpg";
        sizesAvailable = ["S", "M", "L"];
        inStock = true;
        isFeatured = true;
        isNewArrival = false;
        createdAt = Time.now();
      });

      addSampleProduct({
        id = 0;
        name = "Silk Nightsuit";
        description = "Comfortable silk nightsuit for a good night's sleep.";
        price = 3499;
        category = #nightsuit;
        imageUrl = "/assets/generated/product-nightsuit-1.dim_400x500.jpg";
        sizesAvailable = ["S", "M", "L", "XL"];
        inStock = true;
        isFeatured = false;
        isNewArrival = true;
        createdAt = Time.now();
      });

      addSampleProduct({
        id = 0;
        name = "Cotton Undergarment Set";
        description = "Soft cotton undergarment set for everyday use.";
        price = 1999;
        category = #undergarment;
        imageUrl = "/assets/generated/product-undergarment-1.dim_400x500.jpg";
        sizesAvailable = ["S", "M", "L", "XL"];
        inStock = true;
        isFeatured = true;
        isNewArrival = false;
        createdAt = Time.now();
      });

      addSampleProduct({
        id = 0;
        name = "Bralette Set";
        description = "Stylish bralette set available in multiple sizes.";
        price = 2999;
        category = #lingerie;
        imageUrl = "/assets/generated/product-lingerie-1.dim_400x500.jpg";
        sizesAvailable = ["XS", "S", "M", "L"];
        inStock = true;
        isFeatured = false;
        isNewArrival = true;
        createdAt = Time.now();
      });

      addSampleProduct({
        id = 0;
        name = "Sleepwear Pajama Set";
        description = "Cozy sleepwear pajama set for a comfortable night.";
        price = 2799;
        category = #nightsuit;
        imageUrl = "/assets/generated/product-nightsuit-2.dim_400x500.jpg";
        sizesAvailable = ["S", "M", "L", "XL"];
        inStock = true;
        isFeatured = false;
        isNewArrival = false;
        createdAt = Time.now();
      });

      addSampleProduct({
        id = 0;
        name = "Seamless Undergarment Set";
        description = "High-quality seamless undergarment set for everyday comfort.";
        price = 2399;
        category = #undergarment;
        imageUrl = "/assets/generated/product-undergarment-2.dim_400x500.jpg";
        sizesAvailable = ["S", "M", "L", "XL"];
        inStock = true;
        isFeatured = true;
        isNewArrival = false;
        createdAt = Time.now();
      });

      addSampleProduct({
        id = 0;
        name = "Floral Print Lingerie";
        description = "Beautiful floral print lingerie set for a fresh look.";
        price = 3599;
        category = #lingerie;
        imageUrl = "/assets/generated/product-lingerie-1.dim_400x500.jpg";
        sizesAvailable = ["S", "M", "L"];
        inStock = true;
        isFeatured = false;
        isNewArrival = true;
        createdAt = Time.now();
      });

      addSampleProduct({
        id = 0;
        name = "Lace Garter Set";
        description = "Elegant lace garter set to complete your intimate look.";
        price = 1499;
        category = #other;
        imageUrl = "/assets/generated/product-lingerie-1.dim_400x500.jpg";
        sizesAvailable = [];
        inStock = true;
        isFeatured = false;
        isNewArrival = true;
        createdAt = Time.now();
      });

      addSampleProduct({
        id = 0;
        name = "Silk Robe";
        description = "Luxurious silk robe perfect for mornings and evenings.";
        price = 3299;
        category = #other;
        imageUrl = "/assets/generated/product-nightsuit-1.dim_400x500.jpg";
        sizesAvailable = ["S", "M", "L"];
        inStock = true;
        isFeatured = true;
        isNewArrival = false;
        createdAt = Time.now();
      });
    };
  };
};

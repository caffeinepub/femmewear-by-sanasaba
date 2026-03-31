import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export type Size = string;
export type ProductId = bigint;
export interface Product {
    id: ProductId;
    inStock: boolean;
    name: string;
    createdAt: Time;
    isNewArrival: boolean;
    description: string;
    imageUrl: string;
    isFeatured: boolean;
    category: ProductCategory;
    sizesAvailable: Array<Size>;
    price: bigint;
}
export interface UserProfile {
    name: string;
    email: string;
    shippingAddress: string;
}
export enum ProductCategory {
    other = "other",
    nightsuit = "nightsuit",
    undergarment = "undergarment",
    lingerie = "lingerie"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addProduct(productInput: Product): Promise<ProductId>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteProduct(productId: ProductId): Promise<void>;
    getAllProducts(): Promise<Array<Product>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getFeaturedProducts(): Promise<Array<Product>>;
    getNewArrivals(): Promise<Array<Product>>;
    getProductById(productId: ProductId): Promise<Product>;
    getProductsByCategory(category: ProductCategory): Promise<Array<Product>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchProducts(searchTerm: string): Promise<Array<Product>>;
    seedSampleProducts(): Promise<void>;
    updateProduct(productId: ProductId, productInput: Product): Promise<void>;
}

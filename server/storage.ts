import { type Hat, type InsertHat, type User, type InsertUser } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getHats(): Promise<Hat[]>;
  getHat(id: string): Promise<Hat | undefined>;
  getFeaturedHats(): Promise<Hat[]>;
  getHatsByCategory(category: string): Promise<Hat[]>;
  createHat(hat: InsertHat): Promise<Hat>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private hats: Map<string, Hat>;

  constructor() {
    this.users = new Map();
    this.hats = new Map();
    this.initializeHats();
  }

  private initializeHats() {
    const sampleHats: Hat[] = [
      {
        id: "1",
        name: "Classic Black Fedora",
        description: "Handcrafted from premium felt with silk band",
        price: "285.00",
        category: "Fedoras",
        material: "Premium felt with silk band",
        imageUrl: "https://pixabay.com/get/gd96cac4e573e1c237ac0d412dc4dbfebc973174541fcf1a69d7832293451b8e03c8ad1c401005d3081b8698923a03818dd967513625698d057cbb5360906a304_1280.jpg",
        featured: true,
        inStock: true,
        tags: ["classic", "formal", "best-seller"]
      },
      {
        id: "2",
        name: "Heritage Cowboy",
        description: "Genuine leather with hand-tooled details",
        price: "340.00",
        category: "Cowboy",
        material: "Genuine leather with brass accents",
        imageUrl: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800",
        featured: true,
        inStock: true,
        tags: ["leather", "handcrafted", "western"]
      },
      {
        id: "3",
        name: "Panama Classic",
        description: "Ecuadorian straw with grosgrain ribbon",
        price: "195.00",
        category: "Panama",
        material: "Hand-woven Ecuadorian straw",
        imageUrl: "https://pixabay.com/get/gf092066af81d19e56b37b2d60c54a0ca26c4796f76ea70370295d3baa7fdaa89d2a4ac05ab91099641211accf5d936bf0f03e447a87da9454cea706e40b32db0_1280.jpg",
        featured: true,
        inStock: true,
        tags: ["summer", "lightweight", "new"]
      },
      {
        id: "4",
        name: "Parisian Beret",
        description: "Pure wool with traditional French craftsmanship",
        price: "125.00",
        category: "Berets",
        material: "French merino wool",
        imageUrl: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800",
        featured: true,
        inStock: true,
        tags: ["wool", "french", "artistic"]
      },
      {
        id: "5",
        name: "Navy Classic Fedora",
        description: "Wool felt with leather band",
        price: "295.00",
        category: "Fedoras",
        material: "Wool felt with leather band",
        imageUrl: "https://images.unsplash.com/photo-1514327605112-b887c0e61c4a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800",
        featured: false,
        inStock: true,
        tags: ["navy", "classic", "formal"]
      },
      {
        id: "6",
        name: "Natural Panama",
        description: "Hand-woven Ecuadorian straw",
        price: "225.00",
        category: "Panama",
        material: "Ecuadorian straw with grosgrain ribbon",
        imageUrl: "https://images.unsplash.com/photo-1566479179817-c38d0e4b2bf8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800",
        featured: false,
        inStock: true,
        tags: ["natural", "limited-edition", "handwoven"]
      },
      {
        id: "7",
        name: "Gray Tweed Newsboy",
        description: "Harris tweed with silk lining",
        price: "165.00",
        category: "Caps",
        material: "Harris tweed with silk lining",
        imageUrl: "https://images.unsplash.com/photo-1514327605112-b887c0e61c4a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800",
        featured: false,
        inStock: true,
        tags: ["tweed", "vintage", "british"]
      },
      {
        id: "8",
        name: "Vintage Boater",
        description: "Sennit straw with silk band",
        price: "155.00",
        category: "Panama",
        material: "Sennit straw with silk band",
        imageUrl: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800",
        featured: false,
        inStock: true,
        tags: ["vintage", "classic", "summer"]
      }
    ];

    sampleHats.forEach(hat => {
      this.hats.set(hat.id, hat);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getHats(): Promise<Hat[]> {
    return Array.from(this.hats.values());
  }

  async getHat(id: string): Promise<Hat | undefined> {
    return this.hats.get(id);
  }

  async getFeaturedHats(): Promise<Hat[]> {
    return Array.from(this.hats.values()).filter(hat => hat.featured);
  }

  async getHatsByCategory(category: string): Promise<Hat[]> {
    return Array.from(this.hats.values()).filter(hat => 
      hat.category.toLowerCase() === category.toLowerCase()
    );
  }

  async createHat(insertHat: InsertHat): Promise<Hat> {
    const id = randomUUID();
    const hat: Hat = { ...insertHat, id };
    this.hats.set(id, hat);
    return hat;
  }
}

export const storage = new MemStorage();

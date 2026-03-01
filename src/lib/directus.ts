const DIRECTUS_URL = 'http://81.2.236.129:8088';

export interface DirectusUser {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    avatar?: string;
    role: string;
    status: string;
    created_on: string;
}

export interface Post {
    id: string;
    title: string;
    content: string;
    excerpt?: string;
    featured_image?: string;
    slug?: string;
    author?: DirectusUser;
    status: string;
    date_created: string;
    date_updated: string;
    tags?: string[];
}

export interface Comment {
    id: string;
    content: string;
    author: DirectusUser;
    post: string;
    date_created: string;
    status: string;
}

export interface Car {
    id: string;
    title: string;
    description: string;
    images: string[];
    owner: DirectusUser;
    model: string;
    year: number;
    color: string;
    modifications?: string;
    date_created: string;
}

export interface ForSaleCar {
    id: string;
    title: string;
    description: string;
    price: number;
    currency: string;
    images: string[];
    seller: DirectusUser;
    model: string;
    year: number;
    mileage: number;
    fuel_type: string;
    transmission: string;
    color: string;
    condition: string;
    contact_info: {
        phone?: string;
        email?: string;
        location?: string;
    };
    date_created: string;
    status: string;
}

export interface HistoricalContent {
    id: string;
    title: string;
    content: string;
    images: string[];
    period: string;
    category: string;
    date_created: string;
    date_updated: string;
}

class DirectusAPI {
    private baseUrl: string;

    constructor() {
        this.baseUrl = DIRECTUS_URL;
    }

    // Helper function to convert Directus file hash to full URL
    getFileUrl(fileId: string | null | undefined): string | null {
        if (!fileId) return null;

        // If it's already a full URL, return as is
        if (fileId.startsWith('http://') || fileId.startsWith('https://')) {
            return fileId;
        }

        // Try different Directus file access patterns
        // Pattern 1: Direct assets endpoint
        if (fileId.includes('-')) {
            return `${this.baseUrl}/assets/${fileId}`;
        }

        // Pattern 2: Files endpoint
        return `${this.baseUrl}/files/${fileId}`;
    }

    // Helper function to convert array of Directus file hashes to full URLs
    getFileUrls(fileIds: string[] | null | undefined): string[] {
        if (!fileIds || !Array.isArray(fileIds)) return [];

        return fileIds.map(fileId => this.getFileUrl(fileId)).filter(url => url !== null) as string[];
    }

    // Helper function to get file info from Directus
    async getFileInfo(fileId: string): Promise<any> {
        try {
            return await this.request(`/files/${fileId}`);
        } catch (error) {
            console.error('Error fetching file info:', error);
            return null;
        }
    }

    private async request(endpoint: string, options: RequestInit = {}) {
        const url = `${this.baseUrl}${endpoint}`;
        const response = await fetch(url, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
            ...options,
        });

        if (!response.ok) {
            throw new Error(`Directus API error: ${response.statusText}`);
        }

        return response.json();
    }

    // Users
    async getUsers(): Promise<{ data: DirectusUser[] }> {
        return this.request('/items/directus_users');
    }

    async getUser(id: string): Promise<{ data: DirectusUser }> {
        return this.request(`/items/directus_users/${id}`);
    }

    // Posts
    async getPosts(): Promise<{ data: Post[] }> {
        return this.request('/items/posts?sort=-date_created&fields=*,author.*');
    }

    async getPost(id: string): Promise<{ data: Post }> {
        return this.request(`/items/posts/${id}?fields=*,author.*`);
    }

    async getPostBySlug(slug: string): Promise<{ data: Post[] }> {
        return this.request(`/items/posts?filter[slug][_eq]=${slug}&fields=*,author.*`);
    }

    async createPost(post: Partial<Post>): Promise<{ data: Post }> {
        return this.request('/items/posts', {
            method: 'POST',
            body: JSON.stringify(post),
        });
    }

    // Comments
    async getComments(postId: string): Promise<{ data: Comment[] }> {
        return this.request(`/items/comments?filter[post][_eq]=${postId}&sort=date_created`);
    }

    async createComment(comment: Partial<Comment>): Promise<{ data: Comment }> {
        return this.request('/items/comments', {
            method: 'POST',
            body: JSON.stringify(comment),
        });
    }

    // Cars
    async getCars(): Promise<{ data: Car[] }> {
        return this.request('/items/cars?sort=-date_created');
    }

    async getCar(id: string): Promise<{ data: Car }> {
        return this.request(`/items/cars/${id}`);
    }

    async createCar(car: Partial<Car>): Promise<{ data: Car }> {
        return this.request('/items/cars', {
            method: 'POST',
            body: JSON.stringify(car),
        });
    }

    // For Sale Cars
    async getForSaleCars(): Promise<{ data: ForSaleCar[] }> {
        return this.request('/items/for_sale?filter[status][_eq]=published&sort=-date_created');
    }

    async getForSaleCar(id: string): Promise<{ data: ForSaleCar }> {
        return this.request(`/items/for_sale/${id}`);
    }

    async createForSaleCar(car: Partial<ForSaleCar>): Promise<{ data: ForSaleCar }> {
        return this.request('/items/for_sale', {
            method: 'POST',
            body: JSON.stringify(car),
        });
    }

    // Historical Content
    async getHistoricalContent(): Promise<{ data: HistoricalContent[] }> {
        return this.request('/items/historical_content?sort=-date_created');
    }

    async getHistoricalContentItem(id: string): Promise<{ data: HistoricalContent }> {
        return this.request(`/items/historical_content/${id}`);
    }
}

export const directusAPI = new DirectusAPI(); 
export interface Category {
    id: number;
    name: string;
}

export interface Word {
    id: number;
    word: string;
    translation: string;
    category_id: number
}

export interface Rule {
    id: number;
    title: string;
    description: string;
}
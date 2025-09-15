import { db } from '../database/db'
import { Category, Word, Rule } from '../models/models'


export async function loadData() {
    const categories = await getCategories()
    const words = await getWords()
    return { categories, words }
}


export async function getWords(): Promise<Word[]> {
    return await db.getAllAsync<Word>('SELECT * FROM words')
}

export async function addWord(word: string, translation: string, category_id:number): Promise<void> {
    await db.runAsync('INSERT INTO words (word, translation, category_id) VALUES (?,?,?)',
    [word, translation, category_id]
    );
}

export async function getCategories(): Promise<Category[]> {
    return await db.getAllAsync<Category>('SELECT * FROM categories')
}


export async function addCategory(name: string): Promise<void> {
    await db.runAsync('INSERT INTO categories (name) VALUES (?)',
    [name]
    );
}

export async function getRules(): Promise<Rule[]> {
    return await db.getAllAsync<Rule>('SELECT * FROM rules')
}

export async function addRule(title: string, description: string): Promise<void> {
    await db.runAsync('INSERT INTO rules (title, description) VALUES (?, ?)',
    [title, description]
    );
}


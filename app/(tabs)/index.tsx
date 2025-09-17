import {StyleSheet} from "react-native";
import React, { useEffect, useState} from "react";
import { initDB } from "@/src/database/db";
import { loadData } from "@/src/services/services";
import {Category, Word} from '@/src/models/models'
import {SafeAreaProvider, SafeAreaView} from "react-native-safe-area-context";
import AllItemModal from "@/src/components/AllItemsModal";
import AddItemModal from "@/src/components/addItemsModal";


export default function Index() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [words, setWords] = useState<Word[]>([])
    const [modalVisibleWords, setModalVisibleWords] = useState(false)
    const [modalVisibleCategories, setModalVisibleCategories] = useState(false)

    async function refreshData() {
        const { categories, words } = await loadData();
        setCategories(categories);
        setWords(words);
    }

    useEffect(() => {
        (async () => {
            await initDB();
            await refreshData();
        })();
    }, []);


    return (
        <SafeAreaProvider>
            <SafeAreaView style={{flex: 1, padding: 16}}>
                <AllItemModal visible={modalVisibleWords}
                              items={words}
                              title={'All words'}
                              onClose={() => setModalVisibleWords(false)}
                              showAllItems={() => setModalVisibleWords(true)}
                />
                <AllItemModal visible={modalVisibleCategories}
                              items={categories}
                              title={'All Categories'}
                              onClose={() => setModalVisibleCategories(false)}
                              showAllItems={() => setModalVisibleCategories(true)}
                />

            </SafeAreaView>
            <AddItemModal onItemAdded={refreshData}></AddItemModal>
        </SafeAreaProvider>
    );
}


const styles = StyleSheet.create({

});
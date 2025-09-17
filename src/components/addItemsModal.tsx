import { Category} from "@/src/models/models";
import {addWord, addCategory} from "@/src/services/services";
import {useEffect, useState} from "react";
import {getCategories} from "@/src/services/services";
import {Pressable, TextInput, Text, StyleSheet, FlatList, Modal} from "react-native";

type Props = {
    onItemAdded: () => void;
}

export default function AddItemModal({ onItemAdded } :Props) {
    const [name, setName] = useState('');
    const [word, setWord] = useState('');
    const [translation, setTranslation] = useState('');
    const [categories, setCategories] = useState<Category[]>([]);
    const [selectedCat, setSelectedCat] = useState<number | null>(null);

    const [modalVisibleAddWord, setModalVisibleAddWord] = useState(false)
    const [modalVisibleAddCategory, setModalVisibleAddCategory] = useState(false)


    async function loadCategories() {
        setCategories(await getCategories())
    }

    useEffect(() => {
        void loadCategories();
    }, [])

    async function handleAddCategory() {
        if (!name.trim()) return;
        await addCategory(name);
        setName('')
        await loadCategories()
        onItemAdded();
    }

    async function handleAddWord() {
        if (!word.trim() || !translation.trim() || !selectedCat) return;
        await addWord(word, translation, selectedCat);
        setWord('');
        setTranslation('');
        onItemAdded();
    }

    return (
        // <SafeAreaView style={{flex: 1, padding: 16}}>
        <>
            <Modal animationType="slide" transparent={false} visible={modalVisibleAddCategory}
                   onRequestClose={() => setModalVisibleAddCategory}>
                <Text style={{fontSize: 18, fontWeight: "bold"}}>Добавить категорию</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Название категории"
                    value={name}
                    onChangeText={setName}
                />
                <Pressable style={styles.button} onPress={handleAddCategory}>
                    <Text style={styles.buttonText}>Добавить категорию</Text>
                </Pressable>
                <Pressable style={styles.button} onPress={() => setModalVisibleAddCategory(false)}>
                    <Text style={styles.buttonText}>Закрыть</Text>
                </Pressable>

            </Modal>

            <Pressable style={styles.button} onPress={() => setModalVisibleAddCategory(true)}>
                <Text style={styles.buttonText}>Add category</Text>
            </Pressable>


            <Modal animationType="slide" transparent={false} visible={modalVisibleAddWord}
                   onRequestClose={() => setModalVisibleAddWord(false)}>
                <Text style={{fontSize: 18, fontWeight: "bold", marginTop: 20}}>
                    Добавить слово
                </Text>
                <TextInput
                    style={styles.input}
                    placeholder="Слово"
                    value={word}
                    onChangeText={setWord}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Перевод"
                    value={translation}
                    onChangeText={setTranslation}
                />

                <Text style={{marginVertical: 10}}>Выберите категорию:</Text>
                <FlatList
                    data={categories}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({item}) => (
                        <Pressable
                            style={[
                                styles.catItem,
                                selectedCat === item.id && {backgroundColor: "#ddd"},
                            ]}
                            onPress={() => setSelectedCat(item.id)}
                        >
                            <Text>{item.name}</Text>
                        </Pressable>
                    )}
                />
                <Pressable style={styles.button} onPress={handleAddWord}>
                    <Text style={styles.buttonText}>Add word</Text>
                </Pressable>
                <Pressable style={styles.button} onPress={() => setModalVisibleAddWord(false)}>
                    <Text style={styles.buttonText}>Close</Text>
                </Pressable>
            </Modal>

            <Pressable style={styles.button} onPress={() => setModalVisibleAddWord(true)}>
                <Text style={styles.buttonText}>Add word</Text>
            </Pressable>

        </>
        // </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    input: {
        borderWidth: 1,
        borderColor: "gray",
        padding: 8,
        borderRadius: 8,
        marginVertical: 8,
    },
    button: {
        backgroundColor: '#4CAF50',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 12
    },
     buttonText: {
        color: '#fff',
         fontWeight: 'bold'
     },
    catItem: {
        padding: 8,
        borderWidth: 1,
        borderColor: "gray",
        marginVertical: 4,
        borderRadius: 6,
    },
});

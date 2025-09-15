import React from 'react'
import {Word, Category} from "@/src/models/models";
import {FlatList, Modal, Pressable, StyleSheet, Text, View} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


interface Props {
    visible: boolean;
    items:Word[] | Category[];
    onClose: () => void;
    title:string;
    showAllItems: () => void;
}


export default function AllItemModal({ visible, items, onClose, showAllItems, title}: Props) {
    return(<>
            <Pressable style={styles.button} onPress={showAllItems}>
                <Text style={styles.buttonText}>{title}</Text>
            </Pressable>
            <Modal animationType="slide" transparent={false} visible={visible} onRequestClose={onClose}>
                <SafeAreaView style={{flex: 1, padding: 16}}>
                    <Text style={styles.modalTitle}>{title}</Text>
                    <FlatList<Word | Category>
                        data={items} // items: (Word | Category)[]
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={({item}) => {
                            const text = 'word' in item ? `${item.word} — ${item.translation}` : item.name;
                            return (
                                <View style={styles.wordItem}>
                                    <Text>{text}</Text>
                                </View>
                            );
                        }}
                    />
                    <Pressable style={[styles.button, {marginTop: 16}]} onPress={onClose}>
                        <Text style={styles.buttonText}>Close</Text>
                    </Pressable>
                </SafeAreaView>
            </Modal>
        </>
    )
}

const styles = StyleSheet.create({
  button: { backgroundColor: '#4CAF50', padding: 12, borderRadius: 8, alignItems: 'center', marginBottom: 12 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  modalTitle: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 16 },
  wordItem: { paddingVertical: 6, borderBottomWidth: 1, borderColor: '#ccc' },
});
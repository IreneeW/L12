import React, { useState } from 'react';
import {View, Text, TextInput, Button, Alert,StyleSheet,ScrollView,} from 'react-native';
import { datasource } from './Data.js';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingTop: 24,
        paddingHorizontal: 16,
        paddingBottom: 32,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 12,
        marginBottom: 4,
        color: '#222',
    },
    input: {
        borderWidth: 1,
        borderColor: '#555',
        borderRadius: 6,
        paddingHorizontal: 10,
        paddingVertical: 8,
        fontSize: 16,
        marginBottom: 8,
    },
    buttonRow: {
        flexDirection: 'row',
        width: '100%',
        marginTop: 16,
    },
    saveWrapper: {
        flex: 1,
        minWidth: 0,
        marginRight: 5,
    },
    deleteWrapper: {
        flex: 1,
        minWidth: 0,
        marginLeft: 5,
    },
});

const Edit = ({ navigation, route }) => {
    const { index, type } = route.params;
    const sectionIndex = datasource.findIndex((section) => section.title === type);
    const currentItem =
        sectionIndex !== -1 ? datasource[sectionIndex].data[index] : {};

    const [name, setName] = useState(currentItem?.name || '');
    const [price, setPrice] = useState(currentItem?.price || '');
    const [ingredients, setIngredients] = useState(currentItem?.ingredients || '');
    const [image, setImage] = useState(currentItem?.image || '');

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.label}>Name of Item:</Text>
            <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
            />

            <Text style={styles.label}>Price:</Text>
            <TextInput
                style={styles.input}
                value={price}
                onChangeText={setPrice}
            />

            <Text style={styles.label}>Ingredients:</Text>
            <TextInput
                style={styles.input}
                value={ingredients}
                onChangeText={setIngredients}
            />

            <Text style={styles.label}>Image URL:</Text>
            <TextInput
                style={styles.input}
                value={image}
                onChangeText={setImage}
            />

            <View style={styles.buttonRow}>
                <View style={styles.saveWrapper}>
                    <Button
                        title="Save"
                        color="#2596be"
                        onPress={() => {
                            if (!name.trim()) {
                                Alert.alert('Please enter an item name.');
                                return;
                            }

                            if (sectionIndex !== -1 && datasource[sectionIndex].data[index]) {
                                datasource[sectionIndex].data[index] = {
                                    name: name.trim(),
                                    price: price.trim() || '$0.00',
                                    ingredients: ingredients.trim() || 'No ingredients listed',
                                    image: image.trim(),
                                };
                            }

                            navigation.navigate('Home');
                        }}
                    />
                </View>
                <View style={styles.deleteWrapper}>
                    <Button
                        title="Delete"
                        color="red"
                        onPress={() => {
                            Alert.alert('Confirm Delete?', 'Are You Sure?', [
                                {
                                    text: 'Yes',
                                    onPress: () => {
                                        if (sectionIndex !== -1) {
                                            datasource[sectionIndex].data.splice(index, 1);
                                        }
                                        navigation.navigate('Home');
                                    },
                                },
                                { text: 'No' },
                            ]);
                        }}
                    />
                </View>
            </View>
        </ScrollView>
    );
};

export default Edit;
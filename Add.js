import React, { useState } from 'react';
import { View, Text, TextInput, Button ,ScrollView,StyleSheet,Alert} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { datasource } from "./Data.js";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingTop: 36,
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
    },
    pickerWrapper: {
        borderWidth: 1,
        borderColor: '#555',
        borderRadius: 6,
        marginTop: 4,
        marginBottom: 20,
    },
});

const Add = ({ navigation }) => {
    const defaultCategory = datasource[0]?.title || '';
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [ingredients, setIngredients] = useState('');
    const [image, setImage] = useState('');
    const [category, setCategory] = useState(defaultCategory);

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.label}>Item Name:</Text>
            <TextInput
                style={styles.input}
                placeholder="e.g. Butter Croissant"
                value={name}
                onChangeText={setName}
            />

            <Text style={styles.label}>Price:</Text>
            <TextInput
                style={styles.input}
                placeholder="e.g. $4.50"
                value={price}
                onChangeText={setPrice}
            />

            <Text style={styles.label}>Ingredients:</Text>
            <TextInput
                style={styles.input}
                placeholder="e.g. Flour, butter, yeast, sugar"
                value={ingredients}
                onChangeText={setIngredients}
            />

            <Text style={styles.label}>Image URL:</Text>
            <TextInput
                style={styles.input}
                placeholder="https://..."
                value={image}
                onChangeText={setImage}
            />

            <Text style={styles.label}>Category:</Text>
            <View style={styles.pickerWrapper}>
                <Picker
                    selectedValue={category}
                    onValueChange={(value) => setCategory(value)}
                >
                    {datasource.map((section) => (
                        <Picker.Item
                            key={section.title}
                            label={section.title}
                            value={section.title}
                        />
                    ))}
                </Picker>
            </View>

            <Button
                title="Submit"
                onPress={() => {
                    if (!name.trim()) {
                        Alert.alert('Please enter an item name.');
                        return;
                    }

                    const newItem = {
                        name: name.trim(),
                        price: price.trim() || '$0.00',
                        ingredients: ingredients.trim() || 'No ingredients listed',
                        image: image.trim(),
                    };

                    const sectionIndex = datasource.findIndex(
                        (section) => section.title === category
                    );

                    if (sectionIndex !== -1) {
                        datasource[sectionIndex].data.push(newItem);
                    }

                    navigation.navigate('Home');
                }}
            />
        </ScrollView>
    );
};

export default Add;
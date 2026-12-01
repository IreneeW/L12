import React from 'react';
import {StatusBar, Button, SectionList, StyleSheet, Text, TouchableOpacity, View, Image, Alert} from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import {datasource} from './Data.js';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 36,
    paddingHorizontal: 10,
  },
  buttonWrapper: {
    marginBottom: 12,
  },
  opacityStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'lightgrey',
    borderWidth: 1,
    borderColor: '#333',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  textContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textStyle: {
    fontSize: 22,
    textAlign: 'center',
    fontWeight: 'bold',
  },

  priceStyle: {
    fontSize: 18,
    color: '#333',
    marginTop: 6,
    fontWeight: '600',
  },
  cardImage: {
    width: 185,
    height: 260,
    borderRadius: 12,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#222',
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  editButtonWrapper: {
    marginTop: 10,
    width: 100,
  },
});

const Home = ({navigation}) => {
  const renderItem = ({ item, index, section }) => {
    return (
        <TouchableOpacity
            style={styles.opacityStyle}
            onPress={() => {
              Alert.alert('Ingredients:', item.ingredients);
            }}
        >
          <View style={styles.textContainer}>
            <Text style={styles.textStyle}>{item.name}</Text>
            <Text style={styles.priceStyle}>{item.price}</Text>

            <View style={styles.editButtonWrapper}>
              <Button
                  title="Edit"
                  color="#2596be"
                  onPress={() => {
                    navigation.navigate('Edit', {
                      index: index,
                      type: section.title,
                    });
                  }}
              />
            </View>
          </View>

          <Image
              source={{ uri: item.image }}
              style={styles.cardImage}
              resizeMode="cover"
          />
        </TouchableOpacity>
    );
  };


  return (
      <View style={styles.container}>
        <View style={styles.buttonWrapper}>
          <Button
              title=" + ADD BAKERY ITEM"
              onPress={() => {
                navigation.navigate('Add');
              }}
          />
        </View>

        <SectionList
            sections={datasource}
            keyExtractor={(item, index) => item.name + index}
            renderItem={renderItem}
            stickySectionHeadersEnabled={false}
            renderSectionHeader={({ section: { title, icon, bgcolor } }) => (
                <View style={[styles.headerContainer, { backgroundColor: bgcolor }]}>
                  <FontAwesome6 name={icon} size={18} color="#000" />
                  <Text style={styles.headerText}>{title}</Text>
                </View>
            )}
        />
        <StatusBar style="auto" />
      </View>
  );
}



export default Home;
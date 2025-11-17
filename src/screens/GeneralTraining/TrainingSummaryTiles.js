import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const tilesData = [
    {
        title: 'Completed',
        value: '1',
        colors: ['#00C6A7', '#1E90FF'],
    },
    {
        title: 'In Progress',
        value: '1',
        colors: ['#FF8C00', '#FF5E62'],
    },
    {
        title: 'Total Chapters',
        value: '4',
        colors: ['#6A5ACD', '#1E90FF'],
    },
    {
        title: 'Overall Progress',
        value: '45%',
        colors: ['#DA22FF', '#9733EE'],
    },
];

const TrainingSummaryTiles = () => {
    return (
        <View style={styles.container}>
            {tilesData.map((tile, index) => (
                <LinearGradient
                    key={index}
                    colors={tile.colors}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.card}>
                    <Text style={styles.value}>{tile.value}</Text>
                    <Text style={styles.title}>{tile.title}</Text>
                </LinearGradient>
            ))}
        </View>
    );
};

export default TrainingSummaryTiles;

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        padding: 5,
    },
    card: {
        width: '48%',
        height: 80,
        borderRadius: 18,
        padding: 15,
        marginVertical: 8,
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 5,
    },
    value: {
        color: '#fff',
        fontSize: 28,
        fontWeight: 'bold',
    },
    title: {
        color: '#fff',
        fontSize: 15,
        marginTop: 6,
        opacity: 0.9,
    },
});

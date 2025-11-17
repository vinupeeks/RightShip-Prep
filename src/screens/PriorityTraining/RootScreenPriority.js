import React, { useState } from 'react';
import { SafeAreaView, ScrollView, View, Text, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import TrainingSummaryTiles from './TrainingSummaryTiles';
import ChapterFilter from './ChapterFilter';
import ChapterProgressList from './ChapterProgressList';

const RootScreenPriority = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedFilter, setSelectedFilter] = useState('All Chapters');

    return (
        <ScrollView contentContainerStyle={{ padding: 16 }}>
            <View style={styles.header}>
                <Ionicons name="document-text-outline" size={30} color="#007bff" style={styles.headerIcon} />
                <View style={styles.headerTextContainer}>
                    <Text style={styles.headerTitle}>Priority Training Chapters</Text>
                    <Text style={styles.subText}>
                        Select a chapter to begin your maritime training journey.
                    </Text>
                </View>
            </View>

            <TrainingSummaryTiles />
            <ChapterFilter
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedFilter={selectedFilter}
                setSelectedFilter={setSelectedFilter}
            />
            <ChapterProgressList selectedFilter={selectedFilter} searchQuery={searchQuery} />
        </ScrollView>
    );
};

export default RootScreenPriority;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f6f7fb',
        padding: 16,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        backgroundColor: '#f6f7fb',
    },
    headerIcon: {
        marginRight: 10,
    },
    headerTextContainer: {
        flex: 1,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#000',
        marginBottom: 2,
    },
    subText: {
        color: '#666',
        fontSize: 13,
        lineHeight: 18,
    },
});

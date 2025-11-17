import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const chaptersData = [
    { id: 4, title: 'ISM System', progressText: '0/29 Not Started', percentage: 0 },
    { id: 5, title: 'Pollution Prevention and Control', progressText: '15/15 Completed', percentage: 100 },
    { id: 7, title: 'Fuel Management (Oil Fuel)', progressText: '0/10 Not Started', percentage: 0 },
    { id: 21, title: 'Health and Welfare of Seafarers', progressText: '4/8 In Progress', percentage: 50 },
];

const ChapterProgressList = ({ selectedFilter, searchQuery }) => {

    const navigation = useNavigation();

    const getStatus = (ch) => {
        if (ch.percentage === 100) return 'Completed';
        if (ch.progressText.includes('In Progress')) return 'In Progress';
        return 'Not Started';
    }

    const filteredChapters = chaptersData.filter((ch) => {

        // 1. Status Filtering
        let statusMatch = true;
        if (selectedFilter !== 'All Chapters') {
            const chapterStatus = getStatus(ch);
            statusMatch = chapterStatus === selectedFilter;
        }

        const searchMatch = ch.title.toLowerCase().includes(searchQuery.toLowerCase());
        return statusMatch && searchMatch;
    });

    return (
        <FlatList
            data={filteredChapters}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
                <TouchableOpacity onPress={() => navigation.navigate('GeneralChapterDetail', { chapter: item })}>
                    <LinearGradient colors={['#ffffffff', '#dcdce2ff']} style={styles.card}>
                        <View style={styles.header}>
                            <View style={styles.circle}>
                                <Text style={styles.circleText}>{item.id}</Text>
                            </View>
                            <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
                        </View>
                        <View style={styles.footer}>
                            <Text style={styles.progressText}>{item.progressText}</Text>
                            <Text style={styles.percentage}>{item.percentage}%</Text>
                        </View>
                        <View style={styles.progressBarContainer}>
                            <View style={[styles.progressBarFill, { width: `${item.percentage}%` }]} />
                        </View>
                    </LinearGradient>
                </TouchableOpacity>
            )}
            contentContainerStyle={{ paddingBottom: 20 }}
        />
    );
};

export default ChapterProgressList;

const styles = StyleSheet.create({
    card: {
        borderRadius: 16,
        padding: 12,
        marginVertical: 8,
        backgroundColor: '#1E1E1E',
    },
    header: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
    circle: { width: 26, height: 26, borderRadius: 13, backgroundColor: '#FF3B30', justifyContent: 'center', alignItems: 'center', marginRight: 8 },
    circleText: { color: '#fff', fontSize: 13, fontWeight: '600' },
    title: { color: '#000000ff', fontSize: 13, flex: 1, fontWeight: '500' },
    footer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
    progressText: { color: '#000000ff', fontSize: 12 },
    percentage: { color: '#000000ff', fontSize: 12, fontWeight: '500' },
    progressBarContainer: { height: 6, backgroundColor: '#333', borderRadius: 6, overflow: 'hidden' },
    progressBarFill: { height: '100%', backgroundColor: '#FF3B30', borderRadius: 6 },
});

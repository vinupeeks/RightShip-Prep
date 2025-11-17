import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const chaptersData = [
    { id: 2, title: 'Certification and personnel management', progressText: '6/12 In Progress', percentage: 50 },
    { id: 3, title: 'Navigation', progressText: '0/20 Not Started', percentage: 0 },
    { id: 4, title: 'ISM System', progressText: '0/29 Not Started', percentage: 0 },
    { id: 5, title: 'Pollution Prevention and Control', progressText: '5/15 In Progress', percentage: 33 },
    { id: 6, title: "Ship's Structure", progressText: '0/6 Not Started', percentage: 0 },
    { id: 7, title: 'Fuel Management (Oil Fuel)', progressText: '0/10 Not Started', percentage: 0 },
    { id: 8, title: 'Fuel Management (LNG Fuels)', progressText: '0/20 Not Started', percentage: 0 },
    { id: 9, title: 'Cargo Operation – Solid Bulk Cargo other than Grain', progressText: '0/12 Not Started', percentage: 0 },
    { id: 10, title: 'Cargo Operation – Bulk Grain', progressText: '0/22 Not Started', percentage: 0 },
    { id: 11, title: 'Cargo Operation – General Cargo', progressText: '0/24 Not Started', percentage: 0 },
    { id: 12, title: 'Cargo Operation – Cellular Container Ships', progressText: '0/19 Not Started', percentage: 0 },
    { id: 13, title: 'Cargo Operation – Self-Unloading Transhipment', progressText: '0/22 Not Started', percentage: 0 },
    { id: 14, title: 'Hatch Cover and Lifting Appliances', progressText: '0/13 Not Started', percentage: 0 },
    { id: 15, title: 'Gantry Cranes', progressText: '0/15 Not Started', percentage: 0 },
    { id: 16, title: 'Mooring Operations', progressText: '0/13 Not Started', percentage: 0 },
    { id: 17, title: 'Radio and Communication', progressText: '0/4 Not Started', percentage: 0 },
    { id: 18, title: 'Security', progressText: '0/5 Not Started', percentage: 0 },
    { id: 19, title: 'Machinery Space', progressText: '0/30 Not Started', percentage: 0 },
    { id: 20, title: 'General Appearance – Hull and Superstructure', progressText: '0/12 Not Started', percentage: 0 },
    { id: 21, title: 'Health and Welfare of Seafarers', progressText: '0/8 Not Started', percentage: 0 },
    { id: 22, title: 'ICE and Polar Water Operations', progressText: '0/10 Not Started', percentage: 0 },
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
                <TouchableOpacity onPress={() => navigation.navigate('PriorityChapterDetail', { chapter: item })}>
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

import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Modal, FlatList, LayoutAnimation, Platform, UIManager } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Enable LayoutAnimation for smooth expanding/collapsing on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const statusOptions = ['All Chapters', 'Completed', 'In Progress', 'Not Started'];

const ChapterFilter = ({ searchQuery, setSearchQuery, selectedFilter, setSelectedFilter }) => {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [isFilterExpanded, setIsFilterExpanded] = useState(false);

    const handleSelectFilter = (status) => {
        setSelectedFilter(status);
        setIsModalVisible(false);
    };

    const toggleExpansion = (collapse = false) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setIsFilterExpanded(collapse ? false : !isFilterExpanded);

        if (collapse) {
            setIsModalVisible(false);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>

                {isFilterExpanded ? (
                    <>
                        {/* 1. Search Input Wrapper */}
                        <View style={styles.searchInputWrapper}>
                            <Ionicons name="search" size={20} color="#ffffffff" style={styles.searchIcon} />
                            <TextInput
                                style={styles.searchInput}
                                placeholder="Search chapters by name..."
                                placeholderTextColor="#ffffffff"
                                value={searchQuery}
                                onChangeText={setSearchQuery}
                            />
                        </View>

                        <TouchableOpacity
                            style={styles.filterIconButtonExpanded}
                            onPress={() => setIsModalVisible(true)}
                        >
                            <Ionicons name="filter" size={20} color="#fff" />
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={() => toggleExpansion(true)}
                        >
                            <Ionicons name="close" size={24} color="#8E8E93" />
                        </TouchableOpacity>
                    </>
                ) : (
                    <TouchableOpacity
                        style={styles.filterIconButtonCollapsed}
                        onPress={() => toggleExpansion()}
                    >
                        <Ionicons name="filter" size={20} color="#fff" />
                        <Text style={styles.collapsedFilterText}>{selectedFilter.replace('Chapters', '')}</Text>
                    </TouchableOpacity>
                )}
            </View>


            {/* Modal for Status Dropdown */}
            <Modal
                transparent={true}
                visible={isModalVisible}
                onRequestClose={() => setIsModalVisible(false)}
                animationType="fade"
            >
                <TouchableOpacity style={styles.modalOverlay} onPress={() => setIsModalVisible(false)}>
                    <View style={styles.dropdown}>
                        <Text style={styles.filterStatusTitle}>Filter by Status: {selectedFilter}</Text>
                        <FlatList
                            data={statusOptions}
                            keyExtractor={(item) => item}
                            renderItem={({ item }) => (
                                <TouchableOpacity style={styles.dropdownItem} onPress={() => handleSelectFilter(item)}>
                                    <Text style={styles.dropdownItemText}>{item}</Text>
                                    {item === selectedFilter && (
                                        <Ionicons name="checkmark" size={20} color="#007bff" />
                                    )}
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    );
};

export default ChapterFilter;

const styles = StyleSheet.create({
    container: {
        marginBottom: 10,
        marginHorizontal: 5,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        height: 40,
    },
    searchInputWrapper: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#007AFF',
        borderRadius: 12,
        height: 40,
        paddingHorizontal: 10,
        marginRight: 8,
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        color: '#ffffffff',
        fontSize: 14,
        paddingVertical: 0,
    },
    closeButton: {
        width: 44,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    filterIconButtonCollapsed: {
        minWidth: 44,
        height: 40,
        backgroundColor: '#007AFF',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 12,
        flexDirection: 'row',
    },
    filterIconButtonExpanded: {
        width: 44,
        height: 40,
        backgroundColor: '#007AFF',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    collapsedFilterText: {
        color: '#fff',
        fontSize: 14,
        marginLeft: 6,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
        alignItems: 'flex-end',
        paddingTop: 310,
        paddingRight: 16,
    },
    dropdown: {
        width: 250,
        backgroundColor: '#ffffffff',
        borderRadius: 12,
        paddingVertical: 8,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 10,
    },
    filterStatusTitle: {
        color: '#8E8E93',
        fontSize: 13,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#3A3A3C',
    },
    dropdownItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    dropdownItemText: {
        color: '#000000ff',
        fontSize: 16,
    },
});
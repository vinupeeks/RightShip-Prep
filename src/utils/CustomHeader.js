import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, useColorScheme } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const CustomHeader = ({ title, navigation, back }) => {
    const insets = useSafeAreaInsets();

    const showBackButton = !!back;

    return (
        <View style={[styles.headerContainer, { paddingTop: insets.top + 10 }]}>
            <StatusBar barStyle="light-content" backgroundColor="#007AFF" />

            <TouchableOpacity
                style={styles.actionButton}
                onPress={() => navigation?.goBack()}
                disabled={!showBackButton}
            >
                {showBackButton ? (
                    <Ionicons name="arrow-back" size={24} color="#FFF" />
                ) : (
                    <View style={{ width: 24 }} />
                )}
            </TouchableOpacity>

            <View style={styles.titleWrapper}>
                <Text style={styles.title} numberOfLines={1}>{title}</Text>
            </View>

            <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="notifications-outline" size={24} color="#FFF" />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#007AFF',
        paddingBottom: 12,
        paddingHorizontal: 16,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#333333ff',
    },
    titleWrapper: {
        flex: 1,
        alignItems: 'center',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    actionButton: {
        padding: 4,
        marginHorizontal: 8,
    },
});

export default CustomHeader;
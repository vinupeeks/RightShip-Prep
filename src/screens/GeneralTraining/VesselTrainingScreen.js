import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    FlatList,
    LayoutAnimation,
    Platform,
    UIManager,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

if (Platform.OS === 'android') {
    UIManager.setLayoutAnimationEnabledExperimental &&
        UIManager.setLayoutAnimationEnabledExperimental(true);
}

const VesselTrainingScreen = () => {
    const [search, setSearch] = useState('');
    const [expandedId, setExpandedId] = useState(null);

    const navigation = useNavigation();

    const vessels = [ 
        {
            id: 4,
            name: 'Bluewave carrier',
            type: 'Bulk carrier',
            imo: '4567890',
            dwt: '62000',
            flag: 'Marshall Islands',
        }, 
        {
            id: 6,
            name: 'Sea Quest',
            type: 'Chemical',
            imo: '6789012',
            dwt: '45000',
            flag: 'Norway',
        }, 
        {
            id: 9,
            name: 'Aqua Horizon',
            type: 'Oil tanker',
            imo: '9012345',
            dwt: '80000',
            flag: 'Liberia',
        },
        {
            id: 10,
            name: 'Solmarine Explorer',
            type: 'Research',
            imo: '9123456',
            dwt: '12000',
            flag: 'UK',
        },
    ];


    const filteredVessels = vessels.filter(v =>
        v.name.toLowerCase().includes(search.toLowerCase())
    );

    const toggleExpand = id => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setExpandedId(expandedId === id ? null : id);
    };

    const renderVessel = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.headerRow}>
                <View>
                    <Text style={styles.vesselName}>{item.name}</Text>
                    <Text style={styles.vesselType}>{item.type}</Text>
                </View>
                <TouchableOpacity style={styles.trainingBtn}
                    onPress={() => navigation.navigate('GeneralTrainingDetail', { vessel: item })}
                >
                    <Ionicons name="chatbox-ellipses-outline" size={14} color="#fff" />
                    <Text style={styles.trainingText}> General Training</Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity
                style={styles.infoToggle}
                onPress={() => toggleExpand(item.id)}
            >
                <Text style={styles.infoLabel}>Vessel Information</Text>
                <MaterialIcons
                    name={expandedId === item.id ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
                    size={22}
                    color="#000"
                />
            </TouchableOpacity>

            {expandedId === item.id && (
                <View style={styles.infoDetails}>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoKey}>IMO Number</Text>
                        <Text style={styles.infoValue}>{item.imo}</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoKey}>DWT</Text>
                        <Text style={styles.infoValue}>{item.dwt}</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoKey}>Flag</Text>
                        <Text style={styles.infoValue}>{item.flag}</Text>
                    </View>
                </View>
            )}
        </View>
    );

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Ionicons name="document-text-outline" size={30} color="#007bff" style={styles.headerIcon} />
                <View style={styles.headerTextContainer}>
                    <Text style={styles.headerTitle}>General Training</Text>
                    <Text style={styles.subText}>
                        You can take general training under any vessel within the company.
                    </Text>
                </View>
            </View>

            {/* Search */}
            <View style={styles.searchBox}>
                <Ionicons name="search-outline" size={22} color="#007Aff" />
                <TextInput
                    style={styles.input}
                    placeholder="Search vessels..."
                    value={search}
                    onChangeText={setSearch}
                />
                {search ? (
                    <TouchableOpacity onPress={() => setSearch('')}>
                        <Ionicons name="close" size={22} color="#007AFF" />
                    </TouchableOpacity>
                ) : null}
            </View>

            {/* Vessel list */}
            <FlatList
                data={filteredVessels}
                keyExtractor={item => item.id.toString()}
                renderItem={renderVessel}
                contentContainerStyle={{ paddingBottom: 20 }}
            />
        </View>
    );
};

export default VesselTrainingScreen;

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
    searchBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 10,
        paddingHorizontal: 10,
        paddingVertical: 6,
        marginBottom: 10,
    },
    input: {
        flex: 1,
        marginLeft: 8,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 12,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    vesselName: {
        fontWeight: '600',
        fontSize: 16,
    },
    vesselType: {
        color: '#777',
    },
    trainingBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#007bff',
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 4,
    },
    trainingText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '500',
    },
    infoToggle: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
    },
    infoLabel: {
        fontWeight: '500',
    },
    infoDetails: {
        marginTop: 8,
        paddingTop: 6,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 2,
    },
    infoKey: {
        color: '#555',
    },
    infoValue: {
        fontWeight: '500',
    },
});

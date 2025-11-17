import React from 'react';
import { SafeAreaView, ScrollView } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import VesselTrainingScreen from './VesselTrainingScreen';

const Stack = createNativeStackNavigator();

const RootScreenGeneral = () => {
    return (
        <VesselTrainingScreen />
    );
};

export default RootScreenGeneral;

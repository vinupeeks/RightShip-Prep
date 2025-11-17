import { ScrollView, } from 'react-native'
import React, { useState } from 'react'
import TrainingSummaryTiles from './TrainingSummaryTiles'
import ChapterFilter from './ChapterFilter'
import ChapterProgressList from './ChapterProgressList'

const GeneralTrainingDetailScreen = () => {

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedFilter, setSelectedFilter] = useState('All Chapters');

    return (
        <ScrollView contentContainerStyle={{ padding: 16 }}>
            <TrainingSummaryTiles />
            <ChapterFilter searchQuery={searchQuery} setSearchQuery={setSearchQuery} selectedFilter={selectedFilter} setSelectedFilter={setSelectedFilter} />
            <ChapterProgressList selectedFilter={selectedFilter} searchQuery={searchQuery} />
        </ScrollView>
    )
}

export default GeneralTrainingDetailScreen


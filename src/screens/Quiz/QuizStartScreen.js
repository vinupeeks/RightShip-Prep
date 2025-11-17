import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const QuizStartScreen = ({ navigation }) => {
    const quizData = {
        duration: 30,
        totalQuestions: 20,
        chapterName: "Priority Training",
        passPercentage: 30,
        attemptsAllowed: 10,
        currentAttempt: 1
    };

    const handleStartQuiz = () => {
        navigation.navigate('QuizQuestion', {
            currentQuestion: 0,
            quizId: 'your-quiz-id'
        });
    };

    const DetailItem = ({ icon, label, value, color }) => (
        <View style={styles.detailItem}>
            <View style={[styles.detailIconCircle, { backgroundColor: color }]}>
                <Ionicons name={icon} size={20} color="#FFF" />
            </View>
            <View style={styles.detailText}>
                <Text style={styles.detailLabel}>{label}</Text>
                <Text style={styles.detailValue}>{value}</Text>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* --- Top Section: Title & Icon --- */}
                <View style={styles.headerSection}>
                    <View style={styles.iconWrapper}>
                        <Ionicons name="document-text-outline" size={38} color="#1E40AF" />
                    </View>
                    <Text style={styles.headerTitle}>Quiz Assessment</Text>
                    <Text style={styles.headerSubtitle}>{quizData.chapterName}</Text>
                </View>

                <View style={styles.content}>

                    {/* --- Quiz Details Grid --- */}
                    <View style={styles.detailsGrid}>
                        <DetailItem
                            icon="time-outline"
                            label="Duration"
                            value={`${quizData.duration} Mins`}
                            color="#10B981"
                        />
                        <DetailItem
                            icon="help-circle-outline"
                            label="Questions"
                            value={quizData.totalQuestions}
                            color="#F59E0B"
                        />
                        <DetailItem
                            icon="checkmark-circle-outline"
                            label="Pass Score"
                            value={`${quizData.passPercentage}%`}
                            color="#8B5CF6"
                        />
                        <DetailItem
                            icon="refresh-outline"
                            label="Attempt"
                            value={`${quizData.currentAttempt} of ${quizData.attemptsAllowed}`}
                            color="#EF4444"
                        />
                    </View>

                    {/* --- Instructions Card --- */}
                    <View style={styles.instructionsCard}>
                        <View style={styles.instructionsHeader}>
                            <Ionicons name="information-circle" size={22} color="#1E40AF" />
                            <Text style={styles.instructionsTitle}>Instructions</Text>
                        </View>
                        <View style={styles.instructionPoint}>
                            <View style={styles.bullet} />
                            <Text style={styles.instructionText}>Answer all questions within the time limit.</Text>
                        </View>
                        <View style={styles.instructionPoint}>
                            <View style={styles.bullet} />
                            <Text style={styles.instructionText}>Select one option for MCQ questions.</Text>
                        </View>
                        <View style={styles.instructionPoint}>
                            <View style={styles.bullet} />
                            <Text style={styles.instructionText}>Choose True or False for boolean questions.</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* --- Start Button (Fixed at Bottom) --- */}
            <View style={styles.buttonWrapper}>
                <TouchableOpacity style={styles.startButton} onPress={handleStartQuiz}>
                    <Text style={styles.startButtonText}>Start Quiz</Text>
                    <Ionicons name="arrow-forward" size={22} color="#FFF" />
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    scrollContent: {
        flexGrow: 1,
    },
    // --- Header Style ---
    headerSection: {
        backgroundColor: '#FFF',
        paddingVertical: 32,
        paddingHorizontal: 20,
        alignItems: 'center',
        marginBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },
    iconWrapper: {
        backgroundColor: '#EFF6FF',
        borderRadius: 50,
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1E293B',
        marginBottom: 6,
    },
    headerSubtitle: {
        fontSize: 15,
        color: '#64748B',
        fontWeight: '500',
    },

    content: {
        paddingHorizontal: 16,
    },

    // --- Details Grid Style ---
    detailsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    detailItem: {
        width: '48%',
        backgroundColor: '#FFF',
        borderRadius: 14,
        padding: 16,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    detailIconCircle: {
        borderRadius: 24,
        width: 44,
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    detailText: {
        flexShrink: 1,
    },
    detailLabel: {
        fontSize: 12,
        color: '#64748B',
        fontWeight: '500',
        marginBottom: 2,
    },
    detailValue: {
        fontSize: 17,
        fontWeight: '700',
        color: '#1E293B',
    },

    // --- Instructions Style ---
    instructionsCard: {
        backgroundColor: '#FFF',
        borderRadius: 14,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    instructionsHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    instructionsTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: '#1E293B',
        marginLeft: 8,
    },
    instructionPoint: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    bullet: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#1E40AF',
        marginTop: 7,
        marginRight: 12,
    },
    instructionText: {
        fontSize: 14,
        color: '#475569',
        flex: 1,
        lineHeight: 20,
    },

    // --- Button Wrapper (Fixed at Bottom) ---
    buttonWrapper: {
        padding: 16,
        backgroundColor: '#FFF',
        borderTopWidth: 1,
        borderTopColor: '#E2E8F0',
    },
    startButton: {
        backgroundColor: '#1E40AF',
        borderRadius: 12,
        padding: 16,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#1E40AF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 6,
    },
    startButtonText: {
        color: '#FFF',
        fontSize: 17,
        fontWeight: '700',
        marginRight: 8,
    },
});

export default QuizStartScreen;
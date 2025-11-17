import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Modal,
    Dimensions
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

const { width, height } = Dimensions.get('window');

// Define the content types and their order
const CONTENT_TYPES = ['guide', 'general', 'operator', 'ship'];

const QuestionGuideModal = ({ isVisible, onClose, questionData, contentType = 'guide' }) => {
    const [isConfirmed, setIsConfirmed] = useState(false);
    const [currentContentType, setCurrentContentType] = useState(contentType);

    // Reset to initial contentType when modal opens with new questionData
    React.useEffect(() => {
        if (isVisible && questionData) {
            setCurrentContentType(contentType);
        }
    }, [isVisible, questionData, contentType]);

    if (!questionData) {
        return null;
    }

    const { question_no, question, guide, general_notes, operator_procedure, ship_notes } = questionData;

    // Get content based on selected type - return null for empty content
    const getContentByType = (type) => {
        switch (type) {
            case 'guide':
                return guide;
            case 'general':
                return general_notes;
            case 'operator':
                return operator_procedure;
            case 'ship':
                return ship_notes;
            default:
                return guide;
        }
    };

    // Get title based on content type
    const getContentTitle = (type) => {
        switch (type) {
            case 'guide':
                return 'Guide to Inspector';
            case 'general':
                return 'General Notes';
            case 'operator':
                return 'Operator Procedures';
            case 'ship':
                return 'Ship Notes';
            default:
                return 'Guide to Inspector';
        }
    };

    const content = getContentByType(currentContentType);
    const contentTitle = getContentTitle(currentContentType);
    const hasContent = content && content.trim() !== '';

    // Create HTML wrapper for WebView only if content exists
    const htmlContent = hasContent ? `
        <!DOCTYPE html>
        <html>
        <head>
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
                body { 
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
                    line-height: 1.6; 
                    color: #333; 
                    padding: 16px;
                    margin: 0;
                }
                h1, h2, h3 { color: #0d47a1; }
                ul { padding-left: 20px; }
                li { margin-bottom: 8px; }
                strong { color: #c62828; }
            </style>
        </head>
        <body>
            ${content}
        </body>
        </html>
    ` : '';

    // Navigation functions
    const getCurrentIndex = () => {
        return CONTENT_TYPES.indexOf(currentContentType);
    };

    const canGoBack = () => {
        return getCurrentIndex() > 0;
    };

    const canGoNext = () => {
        return getCurrentIndex() < CONTENT_TYPES.length - 1;
    };

    const handleBack = () => {
        const currentIndex = getCurrentIndex();
        if (currentIndex > 0) {
            setCurrentContentType(CONTENT_TYPES[currentIndex - 1]);
        }
    };

    const handleNext = () => {
        const currentIndex = getCurrentIndex();
        if (currentIndex < CONTENT_TYPES.length - 1) {
            setCurrentContentType(CONTENT_TYPES[currentIndex + 1]);
        }
    };

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={isVisible}
            onRequestClose={onClose}
        >
            <SafeAreaView style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                        <Ionicons name="close-outline" size={30} color="#000" />
                    </TouchableOpacity>

                    <View style={styles.modalHeader}>
                        <Text style={styles.guideTitle}>{contentTitle}</Text>
                        <Text style={styles.guideSubtitle}>
                            Please review the {contentTitle.toLowerCase()} carefully.
                        </Text>
                    </View>

                    {/* Question Section */}
                    <View style={styles.questionSection}>
                        <Ionicons name="ellipse" size={12} color="#28A745" style={{ marginRight: 8 }} />
                        <Text style={styles.questionText}>
                            {question_no}. {question}
                        </Text>
                    </View>

                    {/* Content Area */}
                    <View style={styles.contentContainer}>
                        {hasContent ? (
                            <View style={styles.webviewContainer}>
                                <WebView
                                    originWhitelist={['*']}
                                    source={{ html: htmlContent }}
                                    style={styles.webview}
                                    scalesPageToFit={false}
                                />
                            </View>
                        ) : (
                            // No Data Found UI
                            <View style={styles.noDataContainer}>
                                <Ionicons name="document-text-outline" size={64} color="#CCCCCC" />
                                <Text style={styles.noDataTitle}>No data found</Text>
                                <Text style={styles.noDataSubtitle}>
                                    We couldn't find any data matching this section
                                </Text>
                            </View>
                        )}
                    </View>

                    {/* Confirmation Checkbox - Only show if there's content */}
                    {hasContent && (
                        <TouchableOpacity
                            style={styles.confirmRow}
                            onPress={() => setIsConfirmed(prev => !prev)}
                            disabled={isConfirmed}
                        >
                            <Ionicons
                                name={isConfirmed ? "checkbox" : "square-outline"}
                                size={24}
                                color={isConfirmed ? "#007AFF" : "#666"}
                            />
                            <Text style={styles.confirmText}>I HAVE READ AND UNDERSTOOD THIS CONTENT</Text>
                        </TouchableOpacity>
                    )}

                    {/* Footer Buttons */}
                    <View style={styles.modalFooter}>
                        <TouchableOpacity
                            style={[
                                styles.footerButton,
                                !canGoBack() && styles.footerButtonDisabled
                            ]}
                            onPress={handleBack}
                            disabled={!canGoBack()}
                        >
                            <Ionicons name="arrow-back" size={16} color={canGoBack() ? "#000" : "#CCC"} />
                            <Text style={[
                                styles.footerButtonText,
                                !canGoBack() && styles.footerButtonTextDisabled
                            ]}>
                                Back
                            </Text>
                        </TouchableOpacity>

                        {/* Current Position Indicator */}
                        <View style={styles.positionIndicator}>
                            <Text style={styles.positionText}>
                                {getCurrentIndex() + 1} of {CONTENT_TYPES.length}
                            </Text>
                        </View>

                        <TouchableOpacity
                            style={[
                                styles.footerButton,
                                styles.primaryButton,
                                !canGoNext() && styles.footerButtonDisabled
                            ]}
                            onPress={handleNext}
                            disabled={!canGoNext()}
                        >
                            <Text style={[
                                styles.footerButtonText,
                                { color: canGoNext() ? '#FFF' : '#CCC' }
                            ]}>
                                Next
                            </Text>
                            <Ionicons
                                name="arrow-forward"
                                size={16}
                                color={canGoNext() ? "#FFF" : "#CCC"}
                                style={{ marginLeft: 5 }}
                            />
                        </TouchableOpacity>
                    </View>
                </View>
            </SafeAreaView>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        width: '90%',
        height: '90%',
        backgroundColor: '#FFF',
        borderRadius: 15,
        padding: 20,
    },
    closeButton: {
        position: 'absolute',
        top: 10,
        right: 10,
        zIndex: 10,
        padding: 5,
    },
    modalHeader: {
        marginBottom: 15,
        marginTop: 10,
    },
    guideTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#000',
    },
    guideSubtitle: {
        fontSize: 13,
        color: '#666',
        marginTop: 5,
        marginBottom: 15,
    },
    // Content Type Indicator Styles
    contentTypeIndicator: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    indicatorItem: {
        alignItems: 'center',
        flex: 1,
    },
    indicatorDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#EAEAEA',
        marginBottom: 4,
    },
    indicatorDotActive: {
        backgroundColor: '#007AFF',
    },
    indicatorDotEmpty: {
        backgroundColor: '#FF6B6B',
    },
    indicatorText: {
        fontSize: 10,
        color: '#999',
        textAlign: 'center',
    },
    indicatorTextActive: {
        color: '#007AFF',
        fontWeight: 'bold',
    },
    indicatorTextEmpty: {
        color: '#FF6B6B',
    },
    questionSection: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: '#F2F2F7',
        borderRadius: 8,
        padding: 15,
        marginBottom: 15,
    },
    questionText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#28A745',
        flex: 1,
    },
    contentContainer: {
        flex: 1,
        marginBottom: 15,
    },
    webviewContainer: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#EAEAEA',
        borderRadius: 8,
        overflow: 'hidden',
    },
    webview: {
        flex: 1,
    },
    // No Data Found Styles
    noDataContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FAFAFA',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#EAEAEA',
        borderStyle: 'dashed',
    },
    noDataTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#666',
        marginTop: 16,
        marginBottom: 8,
    },
    noDataSubtitle: {
        fontSize: 14,
        color: '#999',
        textAlign: 'center',
        paddingHorizontal: 20,
    },
    confirmRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: '#EAEAEA',
        marginBottom: 15,
    },
    confirmText: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#333',
        marginLeft: 10,
    },
    modalFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 15,
        borderTopWidth: 1,
        borderColor: '#EAEAEA',
    },
    footerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#CCC',
        backgroundColor: '#FFF',
    },
    footerButtonDisabled: {
        borderColor: '#EAEAEA',
        backgroundColor: '#F9F9F9',
    },
    primaryButton: {
        backgroundColor: '#007AFF',
        borderColor: '#007AFF',
    },
    footerButtonText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#000',
    },
    footerButtonTextDisabled: {
        color: '#CCC',
    },
    positionIndicator: {
        alignItems: 'center',
    },
    positionText: {
        fontSize: 12,
        color: '#666',
        fontWeight: '500',
    },
});

export default QuestionGuideModal;
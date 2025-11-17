import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    View,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
    Dimensions,
    Image,
} from 'react-native';

import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { generateValidationSchema } from '../../utils/validationSchema';
import { useDispatch } from 'react-redux';
import { login } from '../../redux/reducers/authReducers';
import LinearGradient from 'react-native-linear-gradient';
import AuthQueries from '../../queries/AuthQueries';
import { setSnackbar } from '../../redux/reducers/snackbarReducers';
import { useNavigation } from '@react-navigation/native';
// -----------------------

const { width } = Dimensions.get('window');

const colors = {
    primary: '#7B68EE',
    primaryDark: '#6A5ACD',
    secondary: '#FF8FB1',
    background: '#FFFFFF',
    cardBackground: '#FFFFFF',
    text: '#2D2E4A',
    textSecondary: '#615F7E',
    textTertiary: '#8C8BA3',
    inputBg: '#F8F9FF',
    error: '#FF5D79',
    borderColor: '#E8E9F3',
    shadow: '#7B68EE',
};

const LoginScreen = () => {
    const dispatch = useDispatch();
    const navigation = useNavigation();

    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);


    // Setup for react-hook-form and validation
    const inputFields = [
        { name: 'username', label: 'Username', required: true, min: 1, max: 36 },
        { name: 'password', label: 'Password', required: true, min: 3, max: 36 },
    ];

    const { control, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(generateValidationSchema(inputFields)),
    });

    // 🚢 Core Mutate Logic (Simulated with AuthQueries.useLoginMutation)
    const LoginMutation = AuthQueries.useLoginMutation(
        async (res) => {
            console.log(`>>>>>>>`, res);

            if (res?.success) {
                dispatch(login(res?.data));
            } else {
                setIsLoading(false);
                dispatch(setSnackbar({
                    open: true,
                    message: res?.message || 'Login failed. Please check your credentials.',
                    color: 'red'
                }));
            }
        }
    );

    const onSubmit = async (data) => {
        setIsLoading(true);
        console.log(data);
        LoginMutation.mutateAsync({
            username: data.username,
            password: data.password
        });
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

            <KeyboardAwareScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollViewContent}
                keyboardShouldPersistTaps="handled"
                extraScrollHeight={20}
            >
                <View style={styles.box}>
                    <View style={styles.card}>
                        <View style={styles.logoContainer}>
                            {/* Assuming you have a logo asset */}
                            {/* <Image
                                source={require('../../../assets/images/logo.png')}
                                style={styles.logo}
                            /> */}
                        </View>

                        <View style={styles.headerContainer}>
                            <Text style={[styles.title, { marginBottom: 10, fontSize: 20, fontWeight: '700' }]}>VIR for Vessel Vetting</Text>
                            <Text style={styles.title}>Sign in to continue</Text>
                        </View>

                        <View style={styles.formContainer}>
                            {/* --- Username Input --- */}
                            <Text style={styles.inputLabel}>Username</Text>
                            <View style={[
                                styles.inputContainer,
                                { borderColor: errors.username ? colors.error : colors.borderColor }
                            ]}>
                                <Ionicons style={styles.startIcon} name="mail-outline" size={20} color={colors.textTertiary} />
                                <Controller
                                    control={control}
                                    rules={{ required: true }}
                                    render={({ field: { onChange, value } }) => (
                                        <TextInput
                                            onChangeText={onChange}
                                            value={value}
                                            autoCapitalize="none"
                                            placeholder="Enter your username"
                                            placeholderTextColor={colors.textTertiary}
                                            style={styles.input}
                                        />
                                    )}
                                    name="username"
                                />
                            </View>
                            {errors.username && <Text style={styles.error}>{errors.username?.message}</Text>}

                            {/* --- Password Input --- */}
                            <Text style={styles.inputLabel}>Password</Text>
                            <View style={[
                                styles.inputContainer,
                                { borderColor: errors.password ? colors.error : colors.borderColor }
                            ]}>
                                <Ionicons style={styles.startIcon} name="lock-closed-outline" size={20} color={colors.textTertiary} />
                                <Controller
                                    control={control}
                                    rules={{ required: true }}
                                    render={({ field: { onChange, value } }) => (
                                        <TextInput
                                            onChangeText={onChange}
                                            value={value}
                                            autoCapitalize="none"
                                            placeholder="Enter your password"
                                            placeholderTextColor={colors.textTertiary}
                                            secureTextEntry={!showPassword}
                                            style={styles.input}
                                        />
                                    )}
                                    name="password"
                                />
                                <TouchableOpacity
                                    onPress={() => setShowPassword(prev => !prev)}
                                    style={styles.endIcon}
                                    hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
                                >
                                    <Ionicons
                                        color={colors.textSecondary}
                                        name={showPassword ? "eye-off-outline" : "eye-outline"}
                                        size={20}
                                    />
                                </TouchableOpacity>
                            </View>

                            {errors.password && <Text style={styles.error}>{errors.password?.message}</Text>}

                            <View style={styles.rememberForgotContainer}>
                                <View style={styles.rememberContainer} />
                                <TouchableOpacity onPress={() => navigation.navigate('forgotPassword')}>
                                    <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View style={styles.buttonContainer}>
                            <View style={styles.buttonWrapper}>
                                <TouchableOpacity
                                    onPress={handleSubmit(onSubmit)}
                                    activeOpacity={0.8}
                                    style={{ width: '100%' }}
                                    disabled={isLoading}
                                >
                                    <LinearGradient
                                        colors={[colors.primary, colors.primaryDark]}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                        style={styles.button}
                                    >
                                        {isLoading ? (
                                            <View style={styles.buttonLoading}>
                                                <Text style={styles.buttonText}>Signing in...</Text>
                                            </View>
                                        ) : (
                                            <>
                                                <Text style={styles.buttonText}>Sign In</Text>
                                                <View style={styles.buttonIconContainer}>
                                                    <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
                                                </View>
                                            </>
                                        )}
                                    </LinearGradient>
                                </TouchableOpacity>
                            </View>
                        </View>

                    </View>
                </View>
            </KeyboardAwareScrollView>
        </SafeAreaView>
    );

};

// --- STYLES ---
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scrollViewContent: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 40,
    },
    box: {
        width: '90%',
        maxWidth: 400,
    },
    card: {
        borderRadius: 28,
        backgroundColor: colors.cardBackground,
        paddingHorizontal: 28,
        paddingVertical: 36,
        shadowColor: colors.shadow,
        shadowOffset: {
            width: 0,
            height: 8,
        },
        shadowOpacity: 0.1,
        shadowRadius: 16,
        elevation: 10,
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 8,
    },
    logo: {
        width: 60,
        height: 60,
        objectFit: 'contain',
    },
    headerContainer: {
        marginBottom: 28,
        alignItems: 'center',
    },
    title: {
        fontSize: 18,
        fontWeight: '500',
        color: colors.text,
    },
    formContainer: {
        marginBottom: 24,
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textSecondary,
        marginBottom: 8,
        marginLeft: 4,
    },
    inputContainer: {
        backgroundColor: colors.inputBg,
        borderRadius: 16,
        marginBottom: 16,
        borderWidth: 1.5,
        height: 58,
        flexDirection: 'row',
        alignItems: 'center',
    },
    input: {
        flex: 1,
        height: '100%',
        fontSize: 15,
        fontWeight: '500',
        color: colors.text,
    },
    startIcon: {
        marginHorizontal: 16,
    },
    endIcon: {
        marginHorizontal: 16,
    },
    rememberForgotContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        marginTop: 4
    },
    forgotPasswordText: {
        fontSize: 14,
        color: colors.primary,
        fontWeight: '600',
    },
    buttonContainer: {
        width: '100%',
        alignItems: 'center'
    },
    buttonWrapper: {
        width: '100%',
        shadowColor: colors.primary,
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 6,
    },
    button: {
        borderRadius: 18,
        height: 56,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        color: '#fff',
        textAlign: 'center',
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    buttonIconContainer: {
        marginLeft: 8,
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.25)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonLoading: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    error: {
        fontSize: 12,
        color: colors.error,
        fontWeight: '500',
        marginLeft: 4,
        marginTop: -12,
        marginBottom: 12,
    },
});

export default LoginScreen;
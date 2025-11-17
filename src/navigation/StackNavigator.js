import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomNavigator from './BottomNavigator';
import ChapterDetailScreenPriority from '../screens/PriorityTraining/ChapterDetailScreen';
import ChapterDetailScreenGeneral from '../screens/GeneralTraining/ChapterDetailScreen';
import GeneralTrainingDetailScreen from '../screens/GeneralTraining/GeneralTrainingDetailScreen';
import CustomHeader from '../utils/CustomHeader';
import QuizStartScreen from '../screens/Quiz/QuizStartScreen';
import QuizQuestionScreen from '../screens/Quiz/QuizQuestionScreen';

const Stack = createNativeStackNavigator();

const screens = [
    { name: "PriorityRoot", label: "PriorityRoot", component: BottomNavigator, header: false },
    { name: "PriorityChapterDetail", label: "Chapters", component: ChapterDetailScreenPriority, },
    { name: "GeneralChapterDetail", label: "Chapters", component: ChapterDetailScreenGeneral, },
    { name: "GeneralTrainingDetail", label: "General", component: GeneralTrainingDetailScreen, },
    { name: "QuizStart", label: "Quiz", component: QuizStartScreen },
    { name: "QuizQuestion", label: "Quiz Question", component: QuizQuestionScreen },
];

const StackNavigator = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                header: ({ route, navigation, back }) => {
                    const currentScreen = screens.find(s => s.name === route.name);

                    if (currentScreen && currentScreen.header === false) { return null; }
                    const title = currentScreen ? currentScreen.label : route.name;
                    return (
                        <CustomHeader title={title} navigation={navigation} back={back} />
                    );
                },
            }}>
            {screens.map((screen) => (
                <Stack.Screen
                    key={screen.name}
                    name={screen.name}
                    component={screen.component}
                    options={screen.options}
                />
            ))}
        </Stack.Navigator>
    );
};

export default StackNavigator;
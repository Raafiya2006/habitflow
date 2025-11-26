import React from 'react';
import { WelcomeSection } from '../components/dashboard/WelcomeSection';
import { StatsOverview } from '../components/dashboard/StatsOverview';
import { TodayProgress } from '../components/dashboard/TodayProgress';
import { MotivationPanel } from '../components/dashboard/MotivationPanel';
import { useHabits } from '../hooks/useHabits';
import { useTasks } from '../hooks/useTasks';
import { coachSuggestions, MOTIVATIONAL_QUOTES } from '../data/sampleData';
import { useAuth } from '../hooks/useAuth';
import { Timer } from '../components/common/Timer';

export const HomePage = () => {
  const { user } = useAuth();
  const { habits, toggleHabitCompletion } = useHabits();
  const { tasks, toggleTaskCompletion } = useTasks();

  if (!user) return null;

  const todaysQuote = MOTIVATIONAL_QUOTES[new Date().getDate() % MOTIVATIONAL_QUOTES.length];
  const coachInsight = coachSuggestions[0].message;

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      <WelcomeSection userName={user.name} />
      
      <StatsOverview 
        currentStreak={user.currentStreak}
        weeklyGoals={85}
        monthlyXP={user.experiencePoints}
        perfectDays={8}
      />

      <div className="grid lg:grid-cols-4 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <TodayProgress
            habits={habits}
            tasks={tasks}
            onCompleteHabit={toggleHabitCompletion}
            onCompleteTask={toggleTaskCompletion}
          />
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Timer 
            initialMinutes={25}
            title="Pomodoro Focus"
            onComplete={() => {
              console.log('Pomodoro completed!');
            }}
          />
          
          <MotivationPanel 
            dailyQuote={todaysQuote}
            coachInsight={coachInsight}
            weeklyProgress={85}
          />
        </div>
      </div>
    </div>
  );
};

export default HomePage;

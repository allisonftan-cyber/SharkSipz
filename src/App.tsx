import { useState, useCallback, useRef, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AppMode,
  BusinessCampaign,
  BusinessTab,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_CAFES,
  INITIAL_CAMPAIGNS,
  INITIAL_OWNER_MENU,
  INITIAL_THREADS,
  OwnerMenuItem,
  ScreenRoute,
  StudentTab,
} from './data/sharksipzData';
import { MobileShell } from './components/MobileShell';
import { ExploreScreen } from './screens/ExploreScreen';
import { CafeDetailScreen } from './screens/CafeDetailScreen';
import { RedeemDealScreen } from './screens/RedeemDealScreen';
import {
  DealsTabScreen,
  SavedTabScreen,
  YouTabScreen,
} from './screens/StudentExtraTabs';
import { BusinessOverviewScreen } from './screens/BusinessOverviewScreen';
import { CreateCampaignScreen } from './screens/CreateCampaignScreen';
import { EditMenuScreen } from './screens/EditMenuScreen';
import { MessagesScreen } from './screens/MessagesScreen';
import { ChoosePlanScreen } from './screens/ChoosePlanScreen';

const STUDENT_TABS: StudentTab[] = ['explore', 'deals', 'saved', 'you'];
const BUSINESS_TABS: BusinessTab[] = ['overview', 'campaigns', 'menu', 'inbox'];

export default function App() {
  const prefersReducedMotion = useReducedMotion();

  const [mode, setMode] = useState<AppMode>('student');
  const [route, setRoute] = useState<ScreenRoute>({
    kind: 'student-tab',
    tab: 'explore',
  });
  const [direction, setDirection] = useState<number>(1);
  const [previousRoute, setPreviousRoute] = useState<ScreenRoute>({
    kind: 'student-tab',
    tab: 'explore',
  });

  // Shared prototype state
  const [cafes, setCafes] = useState(INITIAL_CAFES);
  const [selectedCafeId, setSelectedCafeId] = useState<string>('good-time');
  const [campaigns, setCampaigns] = useState(INITIAL_CAMPAIGNS);
  const [ownerMenu, setOwnerMenu] = useState(INITIAL_OWNER_MENU);
  const [menuUpdatedLabel, setMenuUpdatedLabel] = useState('Updated now');
  const [threads, setThreads] = useState(INITIAL_THREADS);
  const [announcements, setAnnouncements] = useState(INITIAL_ANNOUNCEMENTS);
  const [activePlanName, setActivePlanName] = useState('Starter plan');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimer.current) {
      window.clearTimeout(toastTimer.current);
    }
    toastTimer.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const navigateTo = useCallback(
    (next: ScreenRoute, dir = 1) => {
      setPreviousRoute(route);
      setDirection(dir);
      setRoute(next);
    },
    [route]
  );

  const handleModeChange = (nextMode: AppMode) => {
    if (nextMode === mode) {
      if (nextMode === 'student') {
        navigateTo({ kind: 'student-tab', tab: 'explore' }, -1);
      } else {
        navigateTo({ kind: 'business-tab', tab: 'overview' }, -1);
      }
      return;
    }
    setMode(nextMode);
    if (nextMode === 'student') {
      navigateTo({ kind: 'student-tab', tab: 'explore' }, -1);
    } else {
      navigateTo({ kind: 'business-tab', tab: 'overview' }, 1);
    }
  };

  const handleSelectStudentTab = (tab: StudentTab) => {
    setMode('student');
    const currentIdx =
      route.kind === 'student-tab' ? STUDENT_TABS.indexOf(route.tab) : 0;
    const nextIdx = STUDENT_TABS.indexOf(tab);
    navigateTo({ kind: 'student-tab', tab }, nextIdx >= currentIdx ? 1 : -1);
  };

  const handleSelectBusinessTab = (tab: BusinessTab) => {
    setMode('business');
    const currentIdx =
      route.kind === 'business-tab' ? BUSINESS_TABS.indexOf(route.tab) : 0;
    const nextIdx = BUSINESS_TABS.indexOf(tab);
    navigateTo({ kind: 'business-tab', tab }, nextIdx >= currentIdx ? 1 : -1);
  };

  const handleOpenCafeDetail = (cafeId: string) => {
    setSelectedCafeId(cafeId);
    setMode('student');
    navigateTo({ kind: 'cafe-detail', cafeId }, 1);
  };

  const handleClaimCoupon = (cafeId: string) => {
    setSelectedCafeId(cafeId);
    setMode('student');
    navigateTo({ kind: 'redeem-deal', cafeId }, 1);
  };

  const handleOpenPlans = () => {
    setMode('business');
    navigateTo({ kind: 'choose-plan' }, 1);
  };

  const handleGoBack = () => {
    if (route.kind === 'redeem-deal') {
      if (previousRoute.kind === 'cafe-detail') {
        navigateTo({ kind: 'cafe-detail', cafeId: route.cafeId }, -1);
      } else {
        navigateTo({ kind: 'student-tab', tab: 'deals' }, -1);
      }
      return;
    }
    if (route.kind === 'cafe-detail') {
      if (previousRoute.kind === 'student-tab') {
        navigateTo(previousRoute, -1);
      } else {
        navigateTo({ kind: 'student-tab', tab: 'explore' }, -1);
      }
      return;
    }
    if (route.kind === 'choose-plan') {
      navigateTo({ kind: 'business-tab', tab: 'overview' }, -1);
      return;
    }
    if (route.kind === 'business-tab' && route.tab !== 'overview') {
      navigateTo({ kind: 'business-tab', tab: 'overview' }, -1);
      return;
    }
  };

  // Swipe gestures across screens & tabs
  const handleSwipeLeft = () => {
    if (route.kind === 'student-tab') {
      const idx = STUDENT_TABS.indexOf(route.tab);
      if (idx < STUDENT_TABS.length - 1) {
        handleSelectStudentTab(STUDENT_TABS[idx + 1]);
      }
    } else if (route.kind === 'business-tab') {
      const idx = BUSINESS_TABS.indexOf(route.tab);
      if (idx < BUSINESS_TABS.length - 1) {
        handleSelectBusinessTab(BUSINESS_TABS[idx + 1]);
      }
    }
  };

  const handleSwipeRight = () => {
    if (
      route.kind === 'cafe-detail' ||
      route.kind === 'redeem-deal' ||
      route.kind === 'choose-plan'
    ) {
      handleGoBack();
      return;
    }
    if (route.kind === 'student-tab') {
      const idx = STUDENT_TABS.indexOf(route.tab);
      if (idx > 0) {
        handleSelectStudentTab(STUDENT_TABS[idx - 1]);
      }
    } else if (route.kind === 'business-tab') {
      const idx = BUSINESS_TABS.indexOf(route.tab);
      if (idx > 0) {
        handleSelectBusinessTab(BUSINESS_TABS[idx - 1]);
      }
    }
  };

  // Interactive Data Handlers
  const handleToggleCheckIn = (cafeId: string) => {
    setCafes((prev) =>
      prev.map((c) => {
        if (c.id !== cafeId) return c;
        const nextCheckedIn = !c.userCheckedIn;
        showToast(
          nextCheckedIn
            ? `Checked in at ${c.name}`
            : `Checked out of ${c.name}`
        );
        return {
          ...c,
          userCheckedIn: nextCheckedIn,
          checkedInCount: nextCheckedIn
            ? c.checkedInCount + 1
            : Math.max(0, c.checkedInCount - 1),
        };
      })
    );
  };

  const handleToggleSave = (cafeId: string) => {
    setCafes((prev) =>
      prev.map((c) => {
        if (c.id !== cafeId) return c;
        const nextSaved = !c.saved;
        showToast(nextSaved ? `Saved ${c.name}` : `Removed ${c.name} from Saved`);
        return { ...c, saved: nextSaved };
      })
    );
  };

  const handleCopyCode = (code: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    showToast(`Code ${code} copied`);
  };

  const handleLaunchCampaign = (newCampaign: BusinessCampaign) => {
    setCampaigns((prev) => [newCampaign, ...prev]);
    showToast(`Campaign “${newCampaign.name}” is now live`);
    navigateTo({ kind: 'business-tab', tab: 'overview' }, -1);
  };

  const handleToggleOwnerMenuItem = (itemId: string) => {
    setOwnerMenu((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, available: !item.available } : item
      )
    );
    setMenuUpdatedLabel('Updated just now');
  };

  const handleAddOwnerMenuItem = (item: Omit<OwnerMenuItem, 'id'>) => {
    setOwnerMenu((prev) => [{ ...item, id: `om-${Date.now()}` }, ...prev]);
    setMenuUpdatedLabel('Updated just now');
    showToast(`Added ${item.name} to menu`);
  };

  const handleSendMessage = (threadId: string, text: string) => {
    const nowTime = new Date().toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    });
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              unread: false,
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: 'owner',
                  text,
                  time: nowTime,
                  readReceipt: `Sent · ${nowTime}`,
                },
              ],
            }
          : t
      )
    );
  };

  const handlePostAnnouncement = (title: string, body: string) => {
    setAnnouncements((prev) => [
      {
        id: `ann-${Date.now()}`,
        title,
        body,
        sentAt: 'Just now',
        reach: '218 nearby students',
      },
      ...prev,
    ]);
    showToast('Announcement sent to nearby CSULB students');
  };

  const handleStartTrial = (billing: 'monthly' | 'annual') => {
    setActivePlanName(
      billing === 'annual' ? 'Plus Trial · Annual' : 'Plus Trial · Monthly'
    );
    showToast('14-day Neighborhood Plus trial activated');
    navigateTo({ kind: 'business-tab', tab: 'overview' }, -1);
  };

  // Bottom bar matches Figma: hidden on focused full-screen CTAs (Redeem Deal, Create Campaign, Choose Plan)
  const showBottomBar =
    route.kind === 'student-tab' ||
    route.kind === 'cafe-detail' ||
    (route.kind === 'business-tab' && route.tab !== 'campaigns');

  const activeStudentTab: StudentTab =
    route.kind === 'student-tab' ? route.tab : 'explore';
  const activeBusinessTab: BusinessTab =
    route.kind === 'business-tab' ? route.tab : 'overview';

  const activeCafe =
    cafes.find(
      (c) =>
        c.id ===
        (route.kind === 'cafe-detail' || route.kind === 'redeem-deal'
          ? route.cafeId
          : selectedCafeId)
    ) || cafes[0];

  const screenKey =
    route.kind === 'student-tab'
      ? `student-${route.tab}`
      : route.kind === 'business-tab'
        ? `business-${route.tab}`
        : route.kind === 'cafe-detail'
          ? `detail-${route.cafeId}`
          : route.kind === 'redeem-deal'
            ? `redeem-${route.cafeId}`
            : 'choose-plan';

  const slideOffset = prefersReducedMotion ? 0 : 28;

  return (
    <MobileShell
      mode={mode}
      onModeChange={handleModeChange}
      onOpenPlan={handleOpenPlans}
      isOnPlan={route.kind === 'choose-plan'}
      showBottomBar={showBottomBar}
      activeStudentTab={activeStudentTab}
      activeBusinessTab={activeBusinessTab}
      onSelectStudentTab={handleSelectStudentTab}
      onSelectBusinessTab={handleSelectBusinessTab}
      onSwipeLeft={handleSwipeLeft}
      onSwipeRight={handleSwipeRight}
      toastMessage={toastMessage}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={screenKey}
          initial={{ opacity: 0, x: direction * slideOffset }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -direction * slideOffset }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full"
        >
          {route.kind === 'student-tab' && route.tab === 'explore' && (
            <ExploreScreen
              cafes={cafes}
              selectedCafeId={selectedCafeId}
              onSelectCafe={setSelectedCafeId}
              onOpenCafeDetail={handleOpenCafeDetail}
              onSwitchToBusiness={() => handleModeChange('business')}
            />
          )}

          {route.kind === 'student-tab' && route.tab === 'deals' && (
            <DealsTabScreen
              cafes={cafes}
              onRedeemCafe={handleClaimCoupon}
              onOpenCafe={handleOpenCafeDetail}
            />
          )}

          {route.kind === 'student-tab' && route.tab === 'saved' && (
            <SavedTabScreen
              cafes={cafes}
              onToggleSave={handleToggleSave}
              onOpenCafe={handleOpenCafeDetail}
              onGoExplore={() => handleSelectStudentTab('explore')}
            />
          )}

          {route.kind === 'student-tab' && route.tab === 'you' && (
            <YouTabScreen
              savedCount={cafes.filter((c) => c.saved).length}
              checkInCount={cafes.filter((c) => c.userCheckedIn).length}
              onSwitchToBusiness={() => handleModeChange('business')}
              onOpenBusinessPlans={handleOpenPlans}
            />
          )}

          {route.kind === 'cafe-detail' && (
            <CafeDetailScreen
              cafe={activeCafe}
              onBack={handleGoBack}
              onToggleCheckIn={handleToggleCheckIn}
              onToggleSave={handleToggleSave}
              onClaimCoupon={handleClaimCoupon}
            />
          )}

          {route.kind === 'redeem-deal' && (
            <RedeemDealScreen
              cafe={activeCafe}
              onBack={handleGoBack}
              onBackToExplore={() =>
                navigateTo({ kind: 'student-tab', tab: 'explore' }, -1)
              }
              onCopyCode={handleCopyCode}
            />
          )}

          {route.kind === 'business-tab' && route.tab === 'overview' && (
            <BusinessOverviewScreen
              campaigns={campaigns}
              activePlanName={activePlanName}
              onSwitchToStudent={() => handleModeChange('student')}
              onOpenCampaigns={() => handleSelectBusinessTab('campaigns')}
              onOpenPlans={handleOpenPlans}
            />
          )}

          {route.kind === 'business-tab' && route.tab === 'campaigns' && (
            <CreateCampaignScreen
              onBack={() => handleSelectBusinessTab('overview')}
              onSaveDraft={() => showToast('Campaign draft saved')}
              onLaunchCampaign={handleLaunchCampaign}
            />
          )}

          {route.kind === 'business-tab' && route.tab === 'menu' && (
            <EditMenuScreen
              items={ownerMenu}
              lastUpdatedLabel={menuUpdatedLabel}
              onBack={() => handleSelectBusinessTab('overview')}
              onToggleItem={handleToggleOwnerMenuItem}
              onAddItem={handleAddOwnerMenuItem}
            />
          )}

          {route.kind === 'business-tab' && route.tab === 'inbox' && (
            <MessagesScreen
              threads={threads}
              announcements={announcements}
              onBack={() => handleSelectBusinessTab('overview')}
              onSendMessage={handleSendMessage}
              onPostAnnouncement={handlePostAnnouncement}
            />
          )}

          {route.kind === 'choose-plan' && (
            <ChoosePlanScreen
              onClose={handleGoBack}
              onStartTrial={handleStartTrial}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </MobileShell>
  );
}

import { Routes, Route } from 'react-router-dom'
import Home from '../views/home.tsx'
import DefaultLayout from '../layouts/DefaultLayout.tsx'
import DashboardLayout from '../layouts/DashboardLayout.tsx'
import AuthLayout from '../layouts/AuthLayout.tsx'
import '../App.css'
import Team from '../views/dashboard/team/index.tsx'
import TeamCreate from '../views/dashboard/team/create.tsx'
import TeamEdit from '../views/dashboard/team/edit.tsx'
import TournamentIndex from '../views/tournament/index.tsx'
import MatchIndex from '../views/phase/index.tsx'
import DashboardTournamentIndex from '../views/dashboard/tournament/index.tsx'
import TournamentEdit from '../views/dashboard/tournament/edit.tsx'
import TournamentCreate from '../views/dashboard/tournament/create.tsx'
import DashboardPhaseIndex from '../views/dashboard/phase/index.tsx'
import PhaseCreate from '../views/dashboard/phase/create.tsx'
import NotFound from '../views/not_found.tsx'
import PhaseEdit from '../views/dashboard/phase/edit.tsx'
import DashboardEventIndex from '../views/dashboard/event/index.tsx'
import EventCreate from '../views/dashboard/event/create.tsx'
import EventEdit from '../views/dashboard/event/edit.tsx'
import DashboardMatchIndex from '../views/dashboard/match/index.tsx'
import CreateMatch from '../views/dashboard/match/create.tsx'
import EditMatch from '../views/dashboard/match/edit.tsx'
import HeroIndex from '../views/hero/index.tsx'
import DashboardHeroIndex from '../views/dashboard/hero/index.tsx'
import HeroCreate from '../views/dashboard/hero/create.tsx'
import HeroEdit from '../views/dashboard/hero/edit.tsx'
import DashboardMatchShow from '../views/dashboard/match/show.tsx'
import GameCreate from '../views/dashboard/game/create.tsx'
import DashboardStandingIndex from '../views/dashboard/standing/index.tsx'
import PhaseMatches from '../views/phase/match.tsx'
import CreateDraft from '../views/dashboard/match/create_draft.tsx'
import UpdateFirstPick from '../views/dashboard/match/update_fp.tsx'
import DashboardLogin from '../views/dashboard/auth/login.tsx'
import AdminRoute from '../components/AdminRoute.tsx'
import RegionIndex from '../views/dashboard/region/index.tsx'
import RegionCreate from '../views/dashboard/region/create.tsx'
import RegionEdit from '../views/dashboard/region/edit.tsx'
import HeroStats from '../views/hero_stats/index.tsx'
import HeroStatsDashboard from '../views/dashboard/hero/stats.tsx'
import Login from '../views/auth/login.tsx'
import DashboardHome from '../views/dashboard/home/index.tsx'
import UserProfile from '../views/profile/home.tsx'
import Favourite from '../views/profile/favourite.tsx'

    
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<DefaultLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/tournament" element={<TournamentIndex />} />
        <Route path="/tournament/:slug" element={<MatchIndex />} />
        <Route path="/tournament/:slug/hero-stats" element={<HeroStats />} />
        <Route path="/heroes" element={<HeroIndex/>}/>
        <Route path="/tournament/:slug/:phaseSlug" element={<PhaseMatches/>}/>
        <Route path="/profile" element={<UserProfile/>}/>
        <Route path="/favourite" element={<Favourite/>}/>
        
      </Route>
      <Route element={<AuthLayout />}>
        <Route path="/dashboard/login" element={<DashboardLogin/>}/>
        <Route path="/login" element={<Login/>}/>
      
      </Route>
      <Route element={<AdminRoute/>}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard/home" element={<DashboardHome />} />
          <Route path="/dashboard/team" element={<Team />} />
          <Route path="/dashboard/team/create" element={<TeamCreate />} />
          <Route path="/dashboard/team/edit/:id" element={<TeamEdit />} />
          <Route path="/dashboard/tournament" element={<DashboardTournamentIndex/>}/>
          <Route path="/dashboard/tournament/edit/:id" element={<TournamentEdit/>}/>
          <Route path="/dashboard/tournament/create" element={<TournamentCreate/>}/>
          <Route path="/dashboard/phase" element={<DashboardPhaseIndex/>}/>
          <Route path="/dashboard/phase/create" element={<PhaseCreate/>}/>
          <Route path="/dashboard/phase/edit/:id" element={<PhaseEdit/>}/>
          <Route path="/dashboard/event" element={<DashboardEventIndex/>}/>
          <Route path="/dashboard/event/create" element={<EventCreate/>}/>
          <Route path="/dashboard/event/edit/:id" element={<EventEdit/>}/>
          <Route path="/dashboard/match" element={<DashboardMatchIndex/>}/>
          <Route path="/dashboard/match/create" element={<CreateMatch/>}/>
          <Route path="/dashboard/match/:id/create" element={<GameCreate/>}/>
          <Route path="/dashboard/match/edit/:id" element={<EditMatch/>}/>
          <Route path="/dashboard/match/:id" element={<DashboardMatchShow/>}/>
          <Route path="/dashboard/hero" element={<DashboardHeroIndex/>}/>
          <Route path="/dashboard/hero/create" element={<HeroCreate/>}/>
          <Route path="/dashboard/hero/edit/:id" element={<HeroEdit/>}/>
          <Route path="/dashboard/hero/statistics" element={<HeroStatsDashboard/>}/>
          <Route path="/dashboard/standing" element={<DashboardStandingIndex/>}/>
          <Route path="/dashboard/match/:id/game/:game_id/create" element={<CreateDraft/>}/>
          <Route path="/dashboard/match/:id/game/:game_id/update_fp" element={<UpdateFirstPick/>}/>
          <Route path="/dashboard/region" element={<RegionIndex/>}/>
          <Route path="/dashboard/region/create" element={<RegionCreate/>}/>
          <Route path="/dashboard/region/edit/:id" element={<RegionEdit/>}/>
        </Route>
      </Route>
    </Routes>
  )
}
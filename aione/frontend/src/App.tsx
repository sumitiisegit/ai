import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import LearnAI from './pages/LearnAI'
import PlayExplore from './pages/PlayExplore'
import ToolsAgents from './pages/ToolsAgents'
import NewsResearch from './pages/NewsResearch'
import Profile from './pages/Profile'
import Guides from './pages/Guides'
import GuidePost from './pages/GuidePost'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/learn" element={<LearnAI />} />
        <Route path="/play" element={<PlayExplore />} />
        <Route path="/tools" element={<ToolsAgents />} />
        <Route path="/news" element={<NewsResearch />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/guides/:slug" element={<GuidePost />} />
      </Routes>
    </Layout>
  )
}

export default App

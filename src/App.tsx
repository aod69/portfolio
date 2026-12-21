import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import ResourcesPage from './pages/ResourcesPage'
import PostPage from './pages/PostPage'
import NotFoundPage from './pages/NotFoundPage'
import ToolsPage from './pages/ToolsPage'

/** Routes du site, partagées par le navigateur et la génération des pages statiques. */
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/ressources" element={<ResourcesPage />} />
        <Route path="/ressources/:slug" element={<PostPage />} />
        <Route path="/outils" element={<ToolsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

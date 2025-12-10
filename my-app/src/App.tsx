import {lazy, Suspense} from 'react'
import {ErrorBoundary, type FallbackProps} from 'react-error-boundary'
import {Route, Routes} from 'react-router'
import {LoadingOrError} from '@/components/LoadingOrError'
import Login from './pages/Login'
import AuthCallback from './pages/AuthCallback'
import PrivateRoute from './components/ProtectedRoute'

const Dashboard = lazy(() => import('@/pages/Dashboard'))

function renderError({error}: FallbackProps) {
	return <LoadingOrError error={error} />
}

export function App() {
	return (
		<ErrorBoundary fallbackRender={renderError}>
			<Suspense fallback={<LoadingOrError />}>
				<Routes>
					<Route path="/login" element={<Login />} />
        	<Route path="/oauth/google/callback" element={<AuthCallback />} />
						<Route
							path="/dashboard"
							element={
								<PrivateRoute>
									<Dashboard />
								</PrivateRoute>
							}
						/>
        <Route path="*" element={<Login />} />
				</Routes>
			</Suspense>
		</ErrorBoundary>
	)
}

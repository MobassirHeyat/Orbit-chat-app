/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api } from '../services/api'
import { useNavigate } from 'react-router-dom'
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext(null)
const STORAGE_KEY = 'chat-current-user'

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [user, setUser] = useState()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [accessToken, setAccessToken] = useState(null);
  const isLoggedIn = !!accessToken;

  const persistUser = useCallback((nextUser) => {
    setUser(nextUser.data);
    setAccessToken(nextUser.accessToken);
  }, [])

  const login = useCallback(async (credentials) => {
    setLoading(true)
    setError('')
    try {
      const nextUser = await api.login(credentials);
      persistUser(nextUser);
      return nextUser
    } catch (requestError) {
      setError(requestError.message)
      throw requestError
    } finally {
      setLoading(false)
    }
  }, [persistUser])

  const register = useCallback(async (details) => {
    setLoading(true)
    setError('')
    try {
      const nextUser = await api.register(details)
      persistUser(nextUser)
      return nextUser
    } catch (requestError) {
      setError(requestError.message)
      throw requestError
    } finally {
      setLoading(false)
    }
  }, [persistUser])

  const updateProfile = useCallback((updates) => {
    const nextUser = { ...user, ...updates }
    persistUser(nextUser)
  }, [persistUser, user])

  const logout = useCallback(async () => {
    try {
      await api.logOut();
    } catch (error) {
        console.error("logout request failed", err);      
    }
    finally {
      setAccessToken(null);
      setUser({});// critical for security 
      navigate("/login")
    }
  }, [navigate]);

  // this side effect runs on every render to restore accessToken
  useEffect(() => {
    async function callApi() {
      let token = await api.getAccessToken();
      if (token === false) {
        setLoading(false)
        navigate("/login");
        return;
      }
      setAccessToken(token.accessToken);
      setLoading(false);
      navigate("/dashboard");
    }
    callApi();
  }, []);

  // this side effect runs to get the user 
  useEffect(() => {
    async function getMe() {
      const user = await api.getMe(accessToken);
      setUser(user.data)
    }
    getMe();
  }, [accessToken]);

  // this side effect runs to refresh accessToken
  useEffect(() => {
    if (!accessToken) return;
    async function refreshToken() {
      const token = await api.getAccessToken();
      console.log(token);
      if (!token) {
        setLoading(false);
        setAccessToken(null);
        navigate("/login");
        return;
      }
      setAccessToken(token.accessToken);
    };
    let payload = null;
    if (accessToken) payload = jwtDecode(accessToken);
    const delay = payload?.exp * 1000 - Date.now() - 60_000;
    const id = setTimeout(refreshToken, Math.max(delay, 0));

    return () => (clearTimeout(id));
  }, [accessToken])

  const value = useMemo(
    () => ({ user, loading, error, login, register, logout, updateProfile, isLoggedIn, accessToken }),
    [user, loading, error, login, register, logout, updateProfile, accessToken, isLoggedIn, accessToken],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useProfile } from '../context/ProfileContext'
import UserAvatar from '../components/UserAvatar'
import { api } from '../services/api'

export default function Settings() {
  const { profile } = useProfile()
  const [provider, setProvider] = useState(() => api.aiConfiguration().provider)
  const [apiKey, setApiKey] = useState('')
  const [configured, setConfigured] = useState(() => api.aiConfiguration().configured)
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')

  const saveProvider = (event) => {
    event.preventDefault()
    if (!apiKey.trim()) {
      setError('Informe a chave de API para continuar.')
      return
    }
    api.configureAi(provider, apiKey)
    setApiKey('')
    setConfigured(true)
    setError('')
    setStatus(`Provedor ${provider === 'CLAUDE' ? 'Claude' : 'Gemini'} configurado para esta sessão.`)
  }

  /** @param {import('../services/api').AiProvider} nextProvider */
  const changeProvider = (nextProvider) => {
    if (nextProvider === provider) return
    api.clearAiConfiguration()
    setProvider(nextProvider)
    setApiKey('')
    setConfigured(false)
    setStatus('')
    setError('')
  }

  const clearProvider = () => {
    api.clearAiConfiguration()
    setApiKey('')
    setConfigured(false)
    setStatus('Chave removida desta sessão.')
    setError('')
  }

  return (
    <div>
      <h1 className="text-[28px] font-medium">Configurações</h1>
      <p className="mt-1 text-sm text-muted">Escolha o provedor e configure sua chave para esta sessão.</p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-line bg-white p-5 md:col-span-2">
          <h2 className="text-sm font-medium">Provedor de IA</h2>
          <p className="mt-1 text-xs text-muted">
            Sua chave fica somente na memória desta aba, não é exibida após salvar e é removida ao sair ou recarregar.
          </p>
          <form onSubmit={saveProvider} className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-xs font-medium">Provedor</span>
              <select
                value={provider}
                onChange={(event) => changeProvider(event.target.value === 'CLAUDE' ? 'CLAUDE' : 'GEMINI')}
                className="h-10 w-full rounded-lg border border-line bg-page px-3 text-xs outline-none focus:border-brand"
              >
                <option value="GEMINI">Google Gemini</option>
                <option value="CLAUDE">Anthropic Claude</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-xs font-medium">Chave de API</span>
              <input
                type="password"
                autoComplete="new-password"
                value={apiKey}
                onChange={(event) => setApiKey(event.target.value)}
                placeholder={configured ? 'Informe uma nova chave para substituir' : 'Cole sua chave de API'}
                className="h-10 w-full rounded-lg border border-line bg-page px-3 text-xs outline-none focus:border-brand"
              />
            </label>
            <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
              <button
                type="submit"
                disabled={!apiKey.trim()}
                className="h-10 rounded-lg bg-brand px-5 text-xs font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Usar nesta sessão
              </button>
              {configured && (
                <button
                  type="button"
                  onClick={clearProvider}
                  className="h-10 rounded-lg border border-line px-4 text-xs font-medium hover:border-brand/40"
                >
                  Remover chave
                </button>
              )}
              {status && <span role="status" className="text-xs text-brand">{status}</span>}
              {error && <span role="alert" className="text-xs text-red-700">{error}</span>}
              {configured && !status && <span className="text-xs text-muted">Chave configurada nesta sessão.</span>}
            </div>
          </form>
        </section>

        <section className="rounded-2xl border border-line bg-white p-5 md:col-span-2">
          <p className="text-sm font-medium">Conta</p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <UserAvatar size={48} />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{profile.name}</p>
                <p className="truncate text-xs text-muted">
                  {profile.dept}
                  {profile.role ? ` · ${profile.role}` : ''} · {profile.email}
                </p>
              </div>
            </div>

            <Link
              to="/perfil"
              className="rounded-lg border border-line bg-white px-4 py-2 text-xs font-medium hover:border-brand/40"
            >
              Ver perfil
            </Link>
          </div>

        </section>
      </div>
    </div>
  )
}
import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'

function App() {
  const [session, setSession] = useState(null)
  const [file, setFile] = useState(null)
  const [files, setFiles] = useState([])

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  async function signInWithGoogle() {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
    })
  }

  async function signOut() {
    await supabase.auth.signOut()
  }

  async function uploadFile() {
    if (!file) return

    const fileName = `${Date.now()}-${file.name}`

    const { error } = await supabase.storage
      .from('files')
      .upload(fileName, file)

    if (error) {
      alert(error.message)
    } else {
      alert('File uploaded successfully!')
      fetchFiles()
    }
  }

  async function fetchFiles() {
    const { data, error } = await supabase.storage
      .from('files')
      .list()

    if (!error) {
      setFiles(data)
    }
  }

  async function deleteFile(fileName) {
    const { error } = await supabase.storage
      .from('files')
      .remove([fileName])

    if (error) {
      alert(error.message)
    } else {
      alert('File deleted successfully!')
      fetchFiles()
    }
  }

  useEffect(() => {
    if (session) {
      fetchFiles()
    }
  }, [session])

  const styles = {
  page: {
    minHeight: '100vh',
    background: '#f5f5f7',
    padding: '40px',
    fontFamily:
      '-apple-system, BlinkMacSystemFont, sans-serif',
  },

  container: {
    maxWidth: '1100px',
    margin: 'auto',
    background: '#ffffff',
    borderRadius: '30px',
    padding: '40px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
  },

  header: {
    position: 'relative',
    textAlign: 'center',
    marginBottom: '40px',
  },

  title: {
    fontSize: '38px',
    color: '#1d1d1f',
    marginBottom: '8px',
    fontWeight: '700',
  },

  subtitle: {
    color: '#6e6e73',
    fontSize: '15px',
  },

  statsGrid: {
    display: 'grid',
    gridTemplateColumns:
      'repeat(auto-fit,minmax(250px,1fr))',
    gap: '20px',
    marginBottom: '35px',
  },

  statCard: {
    background: '#ffffff',
    border: '1px solid #e5e5e7',
    borderRadius: '24px',
    padding: '25px',
    textAlign: 'center',
    boxShadow:
      '0 4px 20px rgba(0,0,0,0.04)',
  },

  uploadBox: {
    background: '#ffffff',
    border: '1px solid #e5e5e7',
    borderRadius: '24px',
    padding: '35px',
    textAlign: 'center',
    marginBottom: '35px',
  },

  primaryButton: {
    background: '#0071e3',
    color: '#ffffff',
    border: 'none',
    padding: '12px 22px',
    borderRadius: '999px',
    cursor: 'pointer',
    fontWeight: '600',
  },

  secondaryButton: {
    background: '#f2f2f2',
    color: '#1d1d1f',
    border: '1px solid #dcdcdc',
    padding: '10px 18px',
    borderRadius: '999px',
    cursor: 'pointer',
    fontWeight: '600',
  },

  fileCard: {
    background: '#ffffff',
    border: '1px solid #e5e5e7',
    borderRadius: '18px',
    padding: '18px 22px',
    marginBottom: '14px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  deleteButton: {
    background: '#ff3b30',
    color: 'white',
    border: 'none',
    padding: '8px 14px',
    borderRadius: '999px',
    cursor: 'pointer',
    fontWeight: '600',
  },
}

  if (!session) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background:
            'linear-gradient(135deg, #0f172a 0%, #1e1b4b 45%, #312e81 100%)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          fontFamily: 'Inter, Arial, sans-serif',
        }}
      >
        <div
          style={{
            width: '420px',
            padding: '55px',
            borderRadius: '30px',
            background: 'rgba(15,23,42,0.75)',
            backdropFilter: 'blur(18px)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 12px 45px rgba(0,0,0,0.35)',
            textAlign: 'center',
          }}
        >
          <h1
            style={{
              color: 'white',
              fontSize: '40px',
              marginBottom: '14px',
            }}
          >
            Cloud Storage
          </h1>

          <p
            style={{
              color: '#cbd5e1',
              marginBottom: '35px',
              lineHeight: '1.6',
            }}
          >
            Securely upload, manage and access
            your files anywhere.
          </p>

          <button
            onClick={signInWithGoogle}
            style={{
              width: '100%',
              padding: '15px',
              background:
                'linear-gradient(to right, #6366f1, #8b5cf6)',
              color: 'white',
              border: 'none',
              borderRadius: '14px',
              cursor: 'pointer',
              fontSize: '15px',
              fontWeight: '600',
              boxShadow:
                '0 10px 24px rgba(99,102,241,0.35)',
            }}
          >
            Continue with Google
          </button>
        </div>
      </div>
    )
  }
return (
  <div style={styles.page}>
    <div style={styles.container}>

      <div style={styles.header}>
        <button
          onClick={signOut}
          style={{
            ...styles.secondaryButton,
            position: 'absolute',
            right: 0,
            top: 0,
          }}
        >
          Logout
        </button>

        <h1 style={styles.title}>
          ☁️ Cloud Storage
        </h1>

        <p style={styles.subtitle}>
          Welcome back 👋 Manage your files securely
        </p>
      </div>

      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div
            style={{
              fontSize: '14px',
              color: '#6e6e73',
              marginBottom: '10px',
            }}
          >
            Total Files
          </div>

          <div
            style={{
              fontSize: '42px',
              fontWeight: '700',
              color: '#1d1d1f',
            }}
          >
            {files.length}
          </div>
        </div>

        <div style={styles.statCard}>
          <div
            style={{
              fontSize: '14px',
              color: '#6e6e73',
              marginBottom: '10px',
            }}
          >
            Storage Status
          </div>

          <div
            style={{
              fontSize: '22px',
              fontWeight: '600',
              color: '#0071e3',
            }}
          >
            Active
          </div>
        </div>

        <div style={styles.statCard}>
          <div
            style={{
              fontSize: '14px',
              color: '#6e6e73',
              marginBottom: '10px',
            }}
          >
            Security
          </div>

          <div
            style={{
              fontSize: '22px',
              fontWeight: '600',
              color: '#34c759',
            }}
          >
            Protected
          </div>
        </div>
      </div>

      <div style={styles.uploadBox}>
        <h2
          style={{
            color: '#1d1d1f',
            marginBottom: '20px',
          }}
        >
          Upload New File
        </h2>

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <br />
        <br />

        <button
          onClick={uploadFile}
          style={styles.primaryButton}
        >
          Upload File
        </button>
      </div>

      <h2
        style={{
          color: '#1d1d1f',
          marginBottom: '20px',
        }}
      >
        Recent Files
      </h2>

      {files.length === 0 ? (
        <div
          style={{
            background: '#fafafa',
            padding: '25px',
            borderRadius: '18px',
            textAlign: 'center',
            color: '#6e6e73',
            border: '1px solid #e5e5e7',
          }}
        >
          No files uploaded yet
        </div>
      ) : (
        files.map((f) => {
          const publicUrl =
            supabase.storage
              .from('files')
              .getPublicUrl(f.name).data.publicUrl

          return (
            <div
              key={f.name}
              style={styles.fileCard}
            >
              <div>
                <div
                  style={{
                    fontWeight: '600',
                    color: '#1d1d1f',
                    marginBottom: '4px',
                  }}
                >
                  📄 {f.name}
                </div>

                <div
                  style={{
                    fontSize: '13px',
                    color: '#6e6e73',
                  }}
                >
                  Stored securely in cloud
                </div>
              </div>

              <div>
                <a
                  href={publicUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    marginRight: '15px',
                    color: '#0071e3',
                    textDecoration: 'none',
                    fontWeight: '600',
                  }}
                >
                  View
                </a>

                <button
                  onClick={() => deleteFile(f.name)}
                  style={styles.deleteButton}
                >
                  Delete
                </button>
              </div>
            </div>
          )
        })
      )}

    </div>
  </div>
)
}

export default App
import { useNavigate } from 'react-router-dom'

export default function Login() {
    const navigate = useNavigate()
    const isLoggedIn = localStorage.getItem('isLoggedin') === 'true'

    const handleLogin = () => {
        localStorage.setItem('isLoggedIn', 'true')
        navigate('/dashboard')
    }

    const handleLogout = () => {
        localStorage.removeItem('isLogedIn')
        navigate('/')
    }

    return (
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h2>🔐 Halaman Autentikasi (Login)</h2>
            {isLoggedIn ? (
                <div>
                    <p>Kamu saat ini sedang **Login**.</p>
                    <button onClick={handleLogout} style={{ background: 'red', color: 'white', padding: '8px' }}>Log Out</button>
                </div>
            ) : (
                <div>
                    <p>Kamu belum masuk ke sistem.</p>
                    <button onClick={handleLogin} style={{ background: 'green', color: 'white', padding: '8px' }}>Simulasi Log In</button>
                </div>
            )}
        </div>
    )
}
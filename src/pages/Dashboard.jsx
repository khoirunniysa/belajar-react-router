import { Link, Outlet } from 'react-router-dom'

export default function Dashboard() {
    return (
        <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
            <aside style={{ width: '150px', background: '#ddd', padding: '10px', borderRadius: '5px' }}>
                <h3>Menu</h3>
                <Link to="profile">My Profiles</Link> <br />
                <Link to="settings">Settings</Link>
            </aside>

            <main style={{ flex: 1, padding: '10px', border: '1px solid #ccc' }}>
                <h2>Dashboard Utama</h2>
                <p>Silahkan pilih menu di samping untuk melihat konten bersarang.</p>
            
                <div style={{ marginTop: '20px', background: '#f9f9f9', padding: '15px', border: '1px dashed red' }}>
                    <Outlet />
                </div>
            </main>
        </div>
    )
}
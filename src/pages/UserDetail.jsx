import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function UserDetail() {
    const { userId } = useParams()
    const navigate = useNavigate()
    const [inputId, setInputId] = useState('')

    const tanganiCari = (e) => {
        e.preventDefault()
        if (inputId.trim() !== '') {
            navigate(`/user/${inputId}`)
            setInputId('')
        }
    }

    return (
        <div style={{ padding: '15px', border: '1px solid #bbb', borderRadius: '8px' }}>
            <h2>👤 Detail Pengguna (Dynamic Route)</h2>
            <p style={{ fontSize: '18px' }}>
                ID User Terdeteksi di URL: <strong style={{ color: 'blue' }}>{userId}</strong>
            </p>

            <form onSubmit={tanganiCari} style={{ marginTop: '20px' }}>
                <input
                    type="text"
                    placeholder="Ketik ID sembarang..."
                    value={inputId}
                    onChange={(e) => setInputId(e.target.value)}
                    style={{ padding: '5px', marginRight: '5px' }}
                />
                <button type="submit">Cari User</button>
            </form>
        </div>
    )
}
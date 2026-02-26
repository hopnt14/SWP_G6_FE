import { useState, useEffect } from 'react'
import { attendanceService } from '../services/attendanceService'
import './AttendanceCard.css'

function AttendanceCard() {
    const [currentTime, setCurrentTime] = useState(new Date())
    const [checkInTime, setCheckInTime] = useState(null)
    const [checkOutTime, setCheckOutTime] = useState(null)
    const [isCheckedIn, setIsCheckedIn] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    // Cập nhật thời gian mỗi giây
    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000)
        return () => clearInterval(timer)
    }, [])

    // Load trạng thái từ API khi mount
    useEffect(() => {
        loadTodayAttendance()
    }, [])

    const loadTodayAttendance = async () => {
        try {
            const data = await attendanceService.getTodayAttendance()
            setIsCheckedIn(data.isCurrentlyCheckedIn)
            if (data.firstCheckIn) setCheckInTime(new Date(data.firstCheckIn))
            if (data.lastCheckOut) setCheckOutTime(new Date(data.lastCheckOut))
        } catch (err) {
            console.error('Lỗi load attendance:', err)
        }
    }

    const handleCheck = async () => {
        setLoading(true)
        setError('')
        try {
            const result = await attendanceService.check()
            if (result.type === 'check_in') {
                setCheckInTime(new Date(result.checkTime))
                setIsCheckedIn(true)
                setCheckOutTime(null)
                // Emit event for attendance gate to listen
                window.dispatchEvent(new Event('attendanceUpdated'))
            } else {
                setCheckOutTime(new Date(result.checkTime))
                setIsCheckedIn(false)
            }
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    const formatTime = (date) => {
        if (!date) return '--:--:--'
        return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    }

    const formatDate = (date) => {
        return date.toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' })
    }

    const getWorkDuration = () => {
        if (!checkInTime) return null
        const endTime = checkOutTime || currentTime
        const diff = endTime - new Date(checkInTime)
        const hours = Math.floor(diff / (1000 * 60 * 60))
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
        return `${hours}h ${minutes}m`
    }

    const getStatusLabel = () => {
        if (isCheckedIn) return { text: 'Đang làm việc', cls: 'status-working' }
        if (checkOutTime) return { text: 'Đã hoàn thành', cls: 'status-done' }
        return { text: 'Chưa chấm công', cls: 'status-pending' }
    }

    const status = getStatusLabel()

    return (
        <div className="attendance-card">
            {/* Glow decorations */}
            <div className="card-glow card-glow-1"></div>
            <div className="card-glow card-glow-2"></div>

            <div className="card-inner">
                {/* Card Header */}
                <div className="ac-header">
                    <div className="ac-header-left">
                        <div className="alarm-icon-wrap">
                            <span className="material-icons-round">alarm</span>
                        </div>
                        <h3 className="ac-title">Chấm công hôm nay</h3>
                    </div>
                    <span className="ac-date">{formatDate(currentTime)}</span>
                </div>

                {/* Status + Clock */}
                <div className="ac-clock-section">
                    <span className={`status-badge ${status.cls}`}>{status.text}</span>
                    <div className="ac-time">{formatTime(currentTime)}</div>
                </div>

                {error && <div className="ac-error">{error}</div>}

                {/* Check-in / Duration / Check-out panels */}
                <div className="ac-stats-row">
                    <div className={`ac-panel ${checkInTime ? 'panel-filled' : ''}`}>
                        <div className="panel-label">
                            <span className="dot dot-green"></span>
                            <span>Check-in</span>
                        </div>
                        <span className="panel-time">{formatTime(checkInTime)}</span>
                    </div>

                    <div className="ac-panel ac-panel-duration">
                        <div className="panel-label">
                            <span className="material-icons-round">timer</span>
                            <span>Thời gian làm</span>
                        </div>
                        <span className="panel-time highlight">{getWorkDuration() || '--:--'}</span>
                    </div>

                    <div className={`ac-panel ${checkOutTime ? 'panel-filled' : ''}`}>
                        <div className="panel-label">
                            <span className="dot dot-red"></span>
                            <span>Check-out</span>
                        </div>
                        <span className="panel-time">{formatTime(checkOutTime)}</span>
                    </div>
                </div>

                {/* Actions */}
                <div className="ac-actions">
                    {!isCheckedIn && !checkOutTime && (
                        <button className="btn-check btn-checkin" onClick={handleCheck} disabled={loading}>
                            <span className="material-icons-round">fingerprint</span>
                            {loading ? 'Đang xử lý...' : 'Check-in'}
                        </button>
                    )}
                    {isCheckedIn && (
                        <button className="btn-check btn-checkout" onClick={handleCheck} disabled={loading}>
                            <span className="material-icons-round">logout</span>
                            {loading ? 'Đang xử lý...' : 'Check-out'}
                        </button>
                    )}
                    {!isCheckedIn && checkOutTime && (
                        <div className="completed-msg">
                            <span className="material-icons-round">task_alt</span>
                            Bạn đã hoàn thành chấm công hôm nay!
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default AttendanceCard

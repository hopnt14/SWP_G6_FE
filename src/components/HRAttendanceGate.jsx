import { useState, useEffect } from 'react'
import { attendanceService } from '../services/attendanceService'
import AttendanceCard from './AttendanceCard'
import './HRAttendanceGate.css'

function HRAttendanceGate({ children }) {
    const [hasCheckedIn, setHasCheckedIn] = useState(false)
    const [loading, setLoading] = useState(true)
    const [checkInTime, setCheckInTime] = useState(null)

    useEffect(() => {
        checkAttendanceStatus()
    }, [])

    // Listen for attendance events
    useEffect(() => {
        const handleAttendanceUpdate = () => {
            checkAttendanceStatus()
        }

        window.addEventListener('attendanceUpdated', handleAttendanceUpdate)
        return () => window.removeEventListener('attendanceUpdated', handleAttendanceUpdate)
    }, [])

    const checkAttendanceStatus = async () => {
        try {
            const data = await attendanceService.getTodayAttendance()
            const isCheckedIn = data.firstCheckIn !== null
            setHasCheckedIn(isCheckedIn)
            if (data.firstCheckIn) {
                setCheckInTime(new Date(data.firstCheckIn))
            }
        } catch (err) {
            console.error('Error checking attendance:', err)
            // If there's an error, allow access (fail-open)
            setHasCheckedIn(true)
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div className="attendance-gate-loading">
                <div className="loading-spinner"></div>
                <p>Đang kiểm tra chấm công...</p>
            </div>
        )
    }

    if (!hasCheckedIn) {
        return (
            <div className="attendance-gate">
                <div className="attendance-gate-container">
                    <div className="attendance-gate-header">
                        <div className="gate-icon">
                            <span className="material-icons-round">alarm</span>
                        </div>
                        <h1>Chấm công để bắt đầu làm việc</h1>
                        <p>Vui lòng chấm công vào ca trước khi truy cập trang quản lý HR</p>
                    </div>

                    <div className="attendance-gate-card">
                        <AttendanceCard onCheckIn={() => checkAttendanceStatus()} />
                    </div>

                    <div className="gate-footer">
                        <div className="gate-info">
                            <span className="material-icons-round">info</span>
                            <p>Sau khi chấm công thành công, bạn sẽ được chuyển đến trang quản lý</p>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    // User has checked in, show the dashboard
    return (
        <>
            {children}
        </>
    )
}

export default HRAttendanceGate

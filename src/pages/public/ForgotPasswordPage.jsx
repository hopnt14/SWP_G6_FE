import { Link } from 'react-router-dom'
import './LoginPage.css'

function ForgotPasswordPage() {
    return (
        <div className="login-container">
            <div className="login-box">
                <h2>Quên mật khẩu</h2>
                <p className="form-desc">Nhập email của bạn để nhận link đặt lại mật khẩu</p>

                <div className="form-group">
                    <label>Email</label>
                    <input type="email" placeholder="Nhập email của bạn" />
                </div>

                <button className="btn-submit">Gửi yêu cầu</button>

                <Link to="/login" className="btn-back">
                    ← Quay lại đăng nhập
                </Link>
            </div>
        </div>
    )
}

export default ForgotPasswordPage

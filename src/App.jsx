import "./App.css";
import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [userName, setUserName] = useState("");

  // fungsi validasi custom untuk password
  const validatePassword = (value) => {
    const hasNumber = /\d/.test(value);
    const hasSymbol = /[!@#$%^&*]/.test(value);
    return value.length >= 8 && hasNumber && hasSymbol;
  };

  const onSubmit = (data) => {
    console.log(data);
    setUserName(data.fullName);
    setIsSubmitted(true);
  };

  useEffect(() => {
    if (isSubmitted) {
      const timer = setTimeout(() => setIsSubmitted(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isSubmitted]);

  return (
    <div className="form-container">
      <h2>Form Registrasi Tech Conference</h2>
      <form onSubmit={handleSubmit(onSubmit)}>

        {/* Nama Lengkap */}
        <label>Nama Lengkap</label>
        <input {...register("fullName", { required: "Nama lengkap wajib diisi" })} />
        {errors.fullName && <p className="error-message">{errors.fullName.message}</p>}

        {/* Username */}
        <label>Username</label>
        <input
          {...register("username", {
            required: "Username wajib diisi",
            minLength: { value: 6, message: "Username minimal 6 karakter" },
            maxLength: { value: 20, message: "Username maksimal 20 karakter" },
          })}
        />
        {errors.username && <p style={{ color: "red" }}>{errors.username.message}</p>}

        {/* Email */}
        <label>Email</label>
        <input
          {...register("email", {
            required: "Email wajib diisi",
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Format email tidak valid" },
          })}
        />
        {errors.email && <p style={{ color: "red" }}>{errors.email.message}</p>}

        {/* Password */}
        <label>Password</label>
        <input
          type="password"
          {...register("password", {
            required: "Password wajib diisi",
            validate: (value) =>
              validatePassword(value) || "Password harus 8+ karakter, mengandung angka & simbol",
          })}
        />
        {errors.password && <p style={{ color: "red" }}>{errors.password.message}</p>}

        {/* Umur */}
        <label>Umur</label>
        <input
          type="number"
          {...register("age", {
            required: "Peserta harus berusia antara 18 dan 100 tahun",
            min: { value: 18, message: "Peserta harus berusia antara 18 dan 100 tahun" },
            max: { value: 100, message: "Peserta harus berusia antara 18 dan 100 tahun" },
          })}
        />
        {errors.age && <p style={{ color: "red" }}>{errors.age.message}</p>}

        {/* Tipe Tiket */}
        <label>Tipe Tiket</label>
        <select {...register("ticketType", { required: "Anda harus memilih tipe tiket" })}>
          <option value="">-- Pilih Tipe Tiket --</option>
          <option value="General Access">General Access</option>
          <option value="VIP">VIP</option>
          <option value="Student">Student</option>
        </select>
        {errors.ticketType && <p style={{ color: "red" }}>{errors.ticketType.message}</p>}

        {/* Website */}
        <label>Situs Web Pribadi (opsional)</label>
        <input
          {...register("websiteUrl", {
            pattern: {
              value: /^https?:\/\/[^\s$.?#].[^\s]*$/,
              message: "Format URL tidak valid",
            },
          })}
        />
        {errors.websiteUrl && <p style={{ color: "red" }}>{errors.websiteUrl.message}</p>}

        {/* Checkbox */}
        <label>
          <input
            type="checkbox"
            {...register("agreeToTerms", {
              required: "Anda harus menyetujui syarat dan ketentuan",
            })}
          />
          Saya setuju dengan syarat & ketentuan
        </label>
        {errors.agreeToTerms && <p style={{ color: "red" }}>{errors.agreeToTerms.message}</p>}

        <button type="submit" style={{ marginTop: "20px" }}>Daftar</button>
      </form>

      {isSubmitted && <p className="success-message">Registrasi Berhasil, {userName}!</p>}
    </div>
  );
}

export default App;

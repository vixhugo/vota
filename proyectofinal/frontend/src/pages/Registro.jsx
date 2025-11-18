import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus, Shield, Lock, User, AlertCircle, ArrowRight, Home } from "lucide-react";
import { createUsuario } from "../services/usuarioService";

export default function Registro() {
  const [formData, setFormData] = useState({
    nombres: "",
    apellidos: "",
    dni: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    if (formData.dni.length !== 8 || !/^\d+$/.test(formData.dni)) {
      setError("El DNI debe contener 8 dígitos numéricos.");
      setLoading(false);
      return;
    }

    try {
      await createUsuario(formData);
      setSuccess("¡Registro exitoso! Ahora puedes iniciar sesión.");
      setTimeout(() => {
        navigate("/votar"); // Redirigir a la página de login de votantes
      }, 2000);
    } catch (err) {
      setError(err.message || "Error en el registro. Intente nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1E3A8A] via-[#2563EB] to-[#1E40AF] flex items-center justify-center px-6 py-12">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="w-full max-w-lg"
      >
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
          <div className="bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white p-8 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-2xl backdrop-blur-sm mb-4">
              <UserPlus className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold mb-3">Voto Perú</h1>
            <p className="text-blue-100 text-lg font-medium">Registro de Votante</p>
          </div>

          <div className="p-8">
            <form onSubmit={handleRegister} className="space-y-6">
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 bg-red-500/20 border border-red-400/30 text-red-100 p-4 rounded-xl backdrop-blur-sm"
                >
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">{error}</span>
                </motion.div>
              )}
              {success && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 bg-green-500/20 border border-green-400/30 text-green-100 p-4 rounded-xl backdrop-blur-sm"
                >
                  <Shield className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">{success}</span>
                </motion.div>
              )}

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-white">Nombres</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-300 w-5 h-5" />
                  <input type="text" name="nombres" value={formData.nombres} onChange={handleChange} placeholder="Tus nombres completos" required className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-white/50 focus:border-white/30 outline-none text-white placeholder-blue-200 backdrop-blur-sm transition-all" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-white">Apellidos</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-300 w-5 h-5" />
                  <input type="text" name="apellidos" value={formData.apellidos} onChange={handleChange} placeholder="Tus apellidos completos" required className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-white/50 focus:border-white/30 outline-none text-white placeholder-blue-200 backdrop-blur-sm transition-all" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-white">DNI</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-300 w-5 h-5" />
                  <input type="text" name="dni" value={formData.dni} onChange={handleChange} placeholder="Tu número de DNI (8 dígitos)" required maxLength={8} className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-white/50 focus:border-white/30 outline-none text-white placeholder-blue-200 backdrop-blur-sm transition-all" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-white">Contraseña</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-300 w-5 h-5" />
                  <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Crea una contraseña segura" required className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-white/50 focus:border-white/30 outline-none text-white placeholder-blue-200 backdrop-blur-sm transition-all" />
                </div>
              </div>

              <button type="submit" disabled={loading} className="w-full bg-white text-[#1E3A8A] hover:bg-blue-50 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3 shadow-lg">
                {loading ? (
                  <>
                    <div className="w-6 h-6 border-2 border-[#1E3A8A] border-t-transparent rounded-full animate-spin"></div>
                    Registrando...
                  </>
                ) : (
                  <>
                    Registrarme
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-blue-100">
                ¿Ya tienes una cuenta?{" "}
                <Link to="/votar" className="font-bold text-white hover:underline">
                  Inicia sesión aquí
                </Link>
              </p>
              <Link to="/" className="inline-flex items-center gap-2 mt-4 text-blue-100 hover:text-white transition-colors">
                <Home className="w-4 h-4" />
                Volver al Inicio
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

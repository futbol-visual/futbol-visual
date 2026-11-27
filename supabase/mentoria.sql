-- Tablas para el CRM de Mentoría de Fútbol Visual

-- 1. Perfiles de Mentoría
CREATE TABLE mentorship_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) NOT NULL UNIQUE,
  goals TEXT,
  total_calls INTEGER DEFAULT 4,
  completed_calls INTEGER DEFAULT 0,
  next_call_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Disponibilidad del Alumno
CREATE TABLE mentorship_availabilities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  day_of_week INTEGER, -- 1=Lunes, 7=Domingo
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Resúmenes de Sesiones
CREATE TABLE mentorship_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  session_date TIMESTAMP WITH TIME ZONE NOT NULL,
  summary TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Archivos y Enlaces
CREATE TABLE mentorship_files (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);


-- SEGURIDAD (RLS - Row Level Security)
-- Protegemos los datos para que cada alumno SOLO vea lo suyo
ALTER TABLE mentorship_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Alumno ve tu perfil" ON mentorship_profiles FOR SELECT USING (auth.uid() = user_id);

ALTER TABLE mentorship_availabilities ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Alumno maneja sus horas" ON mentorship_availabilities FOR ALL USING (auth.uid() = user_id);

ALTER TABLE mentorship_sessions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Alumno lee sus sesiones" ON mentorship_sessions FOR SELECT USING (auth.uid() = user_id);

ALTER TABLE mentorship_files ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Alumno ve sus archivos" ON mentorship_files FOR SELECT USING (auth.uid() = user_id);


-- PERMISOS DE ADMIN PARA ADRIÁN
-- Esto permite que tú (adrianmarquezytfa@gmail.com) puedas ver, editar y borrar TODO en tu panel Admin
CREATE POLICY "Admin full access profiles" ON mentorship_profiles FOR ALL USING ( (auth.jwt()->>'email') = 'adrianmarquezytfa@gmail.com' );
CREATE POLICY "Admin full access availabilities" ON mentorship_availabilities FOR ALL USING ( (auth.jwt()->>'email') = 'adrianmarquezytfa@gmail.com' );
CREATE POLICY "Admin full access sessions" ON mentorship_sessions FOR ALL USING ( (auth.jwt()->>'email') = 'adrianmarquezytfa@gmail.com' );
CREATE POLICY "Admin full access files" ON mentorship_files FOR ALL USING ( (auth.jwt()->>'email') = 'adrianmarquezytfa@gmail.com' );

-- Script para crear la estructura de la base de datos
-- Sistema de Gestión de Emprendimiento Tecnológico

-- Tabla de proveedores
CREATE TABLE IF NOT EXISTS proveedores (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(255) NOT NULL,
  contacto VARCHAR(255),
  telefono VARCHAR(50),
  email VARCHAR(255),
  notas TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_nombre (nombre)
);

-- Tabla de productos
CREATE TABLE IF NOT EXISTS productos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(255) NOT NULL,
  categoria VARCHAR(100),
  descripcion TEXT,
  estado ENUM('activo', 'inactivo') DEFAULT 'activo',
  stock_actual INT DEFAULT 0,
  stock_minimo INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_nombre (nombre),
  INDEX idx_categoria (categoria),
  INDEX idx_estado (estado)
);

-- Tabla de relación productos-proveedores con precios
CREATE TABLE IF NOT EXISTS proveedores_productos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  proveedor_id INT NOT NULL,
  producto_id INT NOT NULL,
  costo DECIMAL(10, 2) NOT NULL,
  ultima_compra DATE,
  es_proveedor_preferido BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (proveedor_id) REFERENCES proveedores(id) ON DELETE CASCADE,
  FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE,
  UNIQUE KEY unique_proveedor_producto (proveedor_id, producto_id),
  INDEX idx_proveedor (proveedor_id),
  INDEX idx_producto (producto_id)
);

-- Tabla de clientes
CREATE TABLE IF NOT EXISTS clientes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(255) NOT NULL,
  telefono VARCHAR(50),
  email VARCHAR(255),
  direccion TEXT,
  notas TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_nombre (nombre)
);

-- Tabla de ventas
CREATE TABLE IF NOT EXISTS ventas (
  id INT PRIMARY KEY AUTO_INCREMENT,
  fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  cliente_id INT,
  canal ENUM('local', 'mercado_libre') NOT NULL DEFAULT 'local',
  medio_pago ENUM('efectivo', 'mercado_pago', 'transferencia', 'otro') NOT NULL,
  total_costo DECIMAL(10, 2) NOT NULL,
  total_venta DECIMAL(10, 2) NOT NULL,
  ganancia DECIMAL(10, 2) GENERATED ALWAYS AS (total_venta - total_costo) STORED,
  es_en_cuotas BOOLEAN DEFAULT FALSE,
  fecha_liquidacion DATE,
  notas TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE SET NULL,
  INDEX idx_fecha (fecha),
  INDEX idx_canal (canal),
  INDEX idx_medio_pago (medio_pago),
  INDEX idx_cliente (cliente_id)
);

-- Tabla de detalle de ventas
CREATE TABLE IF NOT EXISTS ventas_detalle (
  id INT PRIMARY KEY AUTO_INCREMENT,
  venta_id INT NOT NULL,
  producto_id INT NOT NULL,
  proveedor_id INT,
  cantidad INT NOT NULL,
  costo_unitario DECIMAL(10, 2) NOT NULL,
  precio_unitario DECIMAL(10, 2) NOT NULL,
  subtotal_costo DECIMAL(10, 2) GENERATED ALWAYS AS (cantidad * costo_unitario) STORED,
  subtotal_venta DECIMAL(10, 2) GENERATED ALWAYS AS (cantidad * precio_unitario) STORED,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (venta_id) REFERENCES ventas(id) ON DELETE CASCADE,
  FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE RESTRICT,
  FOREIGN KEY (proveedor_id) REFERENCES proveedores(id) ON DELETE SET NULL,
  INDEX idx_venta (venta_id),
  INDEX idx_producto (producto_id)
);

-- Tabla de planes de cuotas
CREATE TABLE IF NOT EXISTS cuotas_clientes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  venta_id INT NOT NULL,
  cliente_id INT NOT NULL,
  cantidad_cuotas INT NOT NULL,
  frecuencia ENUM('semanal', 'mensual') NOT NULL,
  monto_cuota DECIMAL(10, 2) NOT NULL,
  fecha_primera_cuota DATE NOT NULL,
  cuotas_pagadas INT DEFAULT 0,
  cuotas_pendientes INT GENERATED ALWAYS AS (cantidad_cuotas - cuotas_pagadas) STORED,
  saldo_total DECIMAL(10, 2) GENERATED ALWAYS AS (monto_cuota * cuotas_pendientes) STORED,
  estado ENUM('activo', 'completado', 'vencido') DEFAULT 'activo',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (venta_id) REFERENCES ventas(id) ON DELETE CASCADE,
  FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE CASCADE,
  INDEX idx_cliente (cliente_id),
  INDEX idx_estado (estado)
);

-- Tabla de pagos de cuotas
CREATE TABLE IF NOT EXISTS cuotas_pagos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  cuota_cliente_id INT NOT NULL,
  numero_cuota INT NOT NULL,
  fecha_pago DATE NOT NULL,
  monto_pagado DECIMAL(10, 2) NOT NULL,
  medio_pago ENUM('efectivo', 'mercado_pago', 'transferencia', 'otro') NOT NULL,
  notas TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (cuota_cliente_id) REFERENCES cuotas_clientes(id) ON DELETE CASCADE,
  INDEX idx_cuota_cliente (cuota_cliente_id),
  INDEX idx_fecha_pago (fecha_pago)
);

-- Tabla de movimientos con proveedores
CREATE TABLE IF NOT EXISTS movimientos_proveedores (
  id INT PRIMARY KEY AUTO_INCREMENT,
  proveedor_id INT NOT NULL,
  tipo ENUM('compra', 'pago', 'ajuste') NOT NULL,
  monto DECIMAL(10, 2) NOT NULL,
  fecha DATE NOT NULL,
  descripcion TEXT,
  venta_detalle_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (proveedor_id) REFERENCES proveedores(id) ON DELETE CASCADE,
  FOREIGN KEY (venta_detalle_id) REFERENCES ventas_detalle(id) ON DELETE SET NULL,
  INDEX idx_proveedor (proveedor_id),
  INDEX idx_tipo (tipo),
  INDEX idx_fecha (fecha)
);

-- Tabla de notificaciones
CREATE TABLE IF NOT EXISTS notificaciones (
  id INT PRIMARY KEY AUTO_INCREMENT,
  tipo ENUM('cuota_vencida', 'stock_bajo', 'liquidacion_pendiente', 'general') NOT NULL,
  titulo VARCHAR(255) NOT NULL,
  mensaje TEXT NOT NULL,
  entidad_tipo VARCHAR(50),
  entidad_id INT,
  leida BOOLEAN DEFAULT FALSE,
  fecha DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_leida (leida),
  INDEX idx_tipo (tipo),
  INDEX idx_fecha (fecha)
);

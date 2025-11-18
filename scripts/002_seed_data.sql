-- Script para poblar la base de datos con datos de ejemplo

-- Insertar proveedores de ejemplo
INSERT INTO proveedores (nombre, contacto, telefono, email, notas) VALUES
('TechSupply SA', 'Juan Pérez', '+54 11 4567-8900', 'ventas@techsupply.com', 'Proveedor mayorista de componentes electrónicos'),
('Distribuidora Tech', 'María González', '+54 11 5678-9000', 'info@distritech.com', 'Distribuidor autorizado de marcas reconocidas'),
('Importaciones Digital', 'Carlos Rodríguez', '+54 11 6789-0000', 'contacto@impdigital.com', 'Importador directo de China'),
('Electrónica Premium', 'Ana Martínez', '+54 11 7890-0000', 'ventas@electronicapremium.com', 'Productos de alta gama');

-- Insertar productos de ejemplo
INSERT INTO productos (nombre, categoria, descripcion, estado, stock_actual, stock_minimo) VALUES
('Mouse Inalámbrico Logitech M185', 'Periféricos', 'Mouse inalámbrico con sensor óptico, alcance 10m', 'activo', 25, 5),
('Teclado Mecánico RGB', 'Periféricos', 'Teclado mecánico gaming con iluminación RGB', 'activo', 15, 3),
('Auriculares Bluetooth', 'Audio', 'Auriculares over-ear con cancelación de ruido', 'activo', 30, 8),
('Webcam Full HD 1080p', 'Accesorios', 'Cámara web con micrófono integrado', 'activo', 20, 5),
('Hub USB 3.0 4 Puertos', 'Accesorios', 'Concentrador USB 3.0 con alimentación externa', 'activo', 40, 10),
('SSD 480GB SATA', 'Almacenamiento', 'Disco sólido SATA III 2.5" 480GB', 'activo', 12, 4),
('Memoria RAM DDR4 8GB', 'Componentes', 'Módulo de memoria DDR4 2666MHz 8GB', 'activo', 35, 10),
('Cable HDMI 2m', 'Cables', 'Cable HDMI 2.0 de alta velocidad 2 metros', 'activo', 60, 15);

-- Relacionar productos con proveedores y precios
INSERT INTO proveedores_productos (proveedor_id, producto_id, costo, ultima_compra, es_proveedor_preferido) VALUES
-- Mouse Inalámbrico (producto 1)
(1, 1, 4500.00, '2024-11-01', TRUE),
(2, 1, 4800.00, '2024-10-15', FALSE),
(3, 1, 4200.00, '2024-10-20', FALSE),
-- Teclado Mecánico (producto 2)
(1, 2, 12000.00, '2024-11-05', TRUE),
(4, 2, 11500.00, '2024-10-25', FALSE),
-- Auriculares (producto 3)
(2, 3, 8500.00, '2024-11-03', TRUE),
(3, 3, 8000.00, '2024-10-18', FALSE),
(4, 3, 9000.00, '2024-10-22', FALSE),
-- Webcam (producto 4)
(1, 4, 7000.00, '2024-11-02', TRUE),
(2, 4, 7200.00, '2024-10-28', FALSE),
-- Hub USB (producto 5)
(1, 5, 2500.00, '2024-11-04', TRUE),
(3, 5, 2300.00, '2024-10-30', FALSE),
-- SSD (producto 6)
(1, 6, 9500.00, '2024-11-01', TRUE),
(2, 6, 9800.00, '2024-10-20', FALSE),
(4, 6, 9200.00, '2024-10-25', FALSE),
-- Memoria RAM (producto 7)
(1, 7, 6000.00, '2024-11-06', TRUE),
(3, 7, 5800.00, '2024-10-28', FALSE),
-- Cable HDMI (producto 8)
(1, 8, 800.00, '2024-11-05', TRUE),
(2, 8, 850.00, '2024-10-30', FALSE),
(3, 8, 750.00, '2024-11-01', FALSE);

-- Insertar clientes de ejemplo
INSERT INTO clientes (nombre, telefono, email, direccion, notas) VALUES
('Roberto Fernández', '+54 9 11 2345-6789', 'roberto.f@email.com', 'Av. Corrientes 1234, CABA', 'Cliente frecuente'),
('Laura Sánchez', '+54 9 11 3456-7890', 'laura.sanchez@email.com', 'Av. Santa Fe 567, CABA', 'Prefiere Mercado Libre'),
('Diego Morales', '+54 9 11 4567-8901', 'diego.morales@email.com', 'Calle Falsa 123, Buenos Aires', 'Compra en cuotas'),
('Sofía Torres', '+54 9 11 5678-9012', 'sofia.torres@email.com', 'Av. Rivadavia 890, CABA', NULL);

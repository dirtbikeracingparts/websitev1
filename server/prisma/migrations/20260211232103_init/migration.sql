/*
  Warnings:

  - You are about to alter the column `fecha_login` on the `login_logs` table. The data in that column could be lost. The data in that column will be cast from `DateTime(0)` to `DateTime`.
  - You are about to drop the column `appelido1` on the `usuario` table. All the data in the column will be lost.
  - You are about to drop the column `appelido2` on the `usuario` table. All the data in the column will be lost.
  - You are about to alter the column `ultimo_inicio_sesion` on the `usuario` table. The data in that column could be lost. The data in that column will be cast from `DateTime(0)` to `DateTime`.

*/
-- AlterTable
ALTER TABLE `login_logs` MODIFY `fecha_login` DATETIME NOT NULL;

-- AlterTable
ALTER TABLE `usuario` DROP COLUMN `appelido1`,
    DROP COLUMN `appelido2`,
    ADD COLUMN `apellido1` VARCHAR(100) NULL,
    ADD COLUMN `apellido2` VARCHAR(100) NULL,
    MODIFY `ultimo_inicio_sesion` DATETIME NULL;

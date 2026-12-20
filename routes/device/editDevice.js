const express = require("express");
const Device = require("../../models/DeviceModel");
const bcrypt = require("bcrypt");

const router = express.Router();

// PUT /api/device/edit/:deviceid
router.put("/:deviceid", async (req, res) => {
  const { deviceid } = req.params;
  const {
    dairyCode,
    status,
    rateChartIds,
    effectiveDates,
    serverSettings,
    weighingScaleSettings,
    analyzerSettings,
    bluetoothPrinterSettings,
    email,
    password,
    oldPassword,
  } = req.body;

  try {
    const trimmedDeviceId = deviceid.trim();
    const device = await Device.findOne({ deviceid: trimmedDeviceId });

    if (!device) {
      return res.status(404).json({ error: "Device not found" });
    }

    // 🔐 Password update logic
    if (password) {
      if (!oldPassword) {
        return res
          .status(400)
          .json({ error: "Old password is required to set a new password" });
      }

      const isMatch = await bcrypt.compare(oldPassword, device.password);
      if (!isMatch) {
        return res.status(401).json({ error: "Old password is incorrect" });
      }

      device.password = await bcrypt.hash(password, 10);
    }

    // 📧 Email duplication check
    if (email && email.trim().toLowerCase() !== device.email) {
      const existingEmailDevice = await Device.findOne({
        email: email.trim().toLowerCase(),
      });
      if (existingEmailDevice) {
        return res
          .status(400)
          .json({ error: "Email already in use by another device" });
      }
      device.email = email.trim().toLowerCase();
    }

    // ✅ Update other fields
    if (dairyCode) device.dairyCode = dairyCode.trim();
    if (status) device.status = status;
    if (rateChartIds) device.rateChartIds = rateChartIds;
    if (effectiveDates) device.effectiveDates = effectiveDates;
    if (serverSettings) device.serverSettings = serverSettings;
    if (
      weighingScaleSettings &&
      typeof weighingScaleSettings === "object" &&
      !Array.isArray(weighingScaleSettings)
    ) {
      const currentScaleSettings = device.weighingScaleSettings?.toObject
        ? device.weighingScaleSettings.toObject()
        : device.weighingScaleSettings || {};

      device.weighingScaleSettings = {
        baudRate:
          weighingScaleSettings.baudRate !== undefined
            ? weighingScaleSettings.baudRate
            : (currentScaleSettings.baudRate ?? 2400),
        dataBits:
          weighingScaleSettings.dataBits !== undefined
            ? weighingScaleSettings.dataBits
            : (currentScaleSettings.dataBits ?? 8),
        parityBit:
          weighingScaleSettings.parityBit !== undefined
            ? weighingScaleSettings.parityBit
            : (currentScaleSettings.parityBit ?? "none"),
        stopBit:
          weighingScaleSettings.stopBit !== undefined
            ? weighingScaleSettings.stopBit
            : (currentScaleSettings.stopBit ?? 1),
        autoTare:
          weighingScaleSettings.autoTare !== undefined
            ? weighingScaleSettings.autoTare
            : (currentScaleSettings.autoTare ?? true),
        tareCommand:
          weighingScaleSettings.tareCommand !== undefined
            ? weighingScaleSettings.tareCommand
            : (currentScaleSettings.tareCommand ?? "T"),
        accuracy:
          weighingScaleSettings.accuracy !== undefined
            ? weighingScaleSettings.accuracy
            : (currentScaleSettings.accuracy ?? 100),
        selectedScale:
          weighingScaleSettings.selectedScale !== undefined
            ? weighingScaleSettings.selectedScale
            : (currentScaleSettings.selectedScale ?? ""),
        autoConnect:
          weighingScaleSettings.autoConnect !== undefined
            ? weighingScaleSettings.autoConnect
            : (currentScaleSettings.autoConnect ?? false),
        comPort:
          weighingScaleSettings.comPort !== undefined
            ? weighingScaleSettings.comPort
            : (currentScaleSettings.comPort ?? ""),
        portIndex:
          weighingScaleSettings.portIndex !== undefined
            ? weighingScaleSettings.portIndex
            : (currentScaleSettings.portIndex ?? null),
        bluetoothServiceClassId:
          weighingScaleSettings.bluetoothServiceClassId !== undefined
            ? weighingScaleSettings.bluetoothServiceClassId
            : (currentScaleSettings.bluetoothServiceClassId ?? ""),
        vendorId:
          weighingScaleSettings.vendorId !== undefined
            ? weighingScaleSettings.vendorId
            : (currentScaleSettings.vendorId ?? null),
        productId:
          weighingScaleSettings.productId !== undefined
            ? weighingScaleSettings.productId
            : (currentScaleSettings.productId ?? null),
        portLabel:
          weighingScaleSettings.portLabel !== undefined
            ? weighingScaleSettings.portLabel
            : (currentScaleSettings.portLabel ?? ""),
      };
    }
    if (
      analyzerSettings &&
      typeof analyzerSettings === "object" &&
      !Array.isArray(analyzerSettings)
    ) {
      const currentAnalyzerSettings = device.analyzerSettings?.toObject
        ? device.analyzerSettings.toObject()
        : device.analyzerSettings || {};

      device.analyzerSettings = {
        baudRate:
          analyzerSettings.baudRate !== undefined
            ? analyzerSettings.baudRate
            : (currentAnalyzerSettings.baudRate ?? 9600),
        dataBits:
          analyzerSettings.dataBits !== undefined
            ? analyzerSettings.dataBits
            : (currentAnalyzerSettings.dataBits ?? 8),
        parityBit:
          analyzerSettings.parityBit !== undefined
            ? analyzerSettings.parityBit
            : (currentAnalyzerSettings.parityBit ?? "none"),
        stopBit:
          analyzerSettings.stopBit !== undefined
            ? analyzerSettings.stopBit
            : (currentAnalyzerSettings.stopBit ?? 1),
        selectedAnalyzer:
          analyzerSettings.selectedAnalyzer !== undefined
            ? analyzerSettings.selectedAnalyzer
            : (currentAnalyzerSettings.selectedAnalyzer ?? ""),
        autoConnect:
          analyzerSettings.autoConnect !== undefined
            ? analyzerSettings.autoConnect
            : (currentAnalyzerSettings.autoConnect ?? false),
        comPort:
          analyzerSettings.comPort !== undefined
            ? analyzerSettings.comPort
            : (currentAnalyzerSettings.comPort ?? ""),
        portIndex:
          analyzerSettings.portIndex !== undefined
            ? analyzerSettings.portIndex
            : (currentAnalyzerSettings.portIndex ?? null),
        bluetoothServiceClassId:
          analyzerSettings.bluetoothServiceClassId !== undefined
            ? analyzerSettings.bluetoothServiceClassId
            : (currentAnalyzerSettings.bluetoothServiceClassId ?? ""),
        vendorId:
          analyzerSettings.vendorId !== undefined
            ? analyzerSettings.vendorId
            : (currentAnalyzerSettings.vendorId ?? null),
        productId:
          analyzerSettings.productId !== undefined
            ? analyzerSettings.productId
            : (currentAnalyzerSettings.productId ?? null),
        portLabel:
          analyzerSettings.portLabel !== undefined
            ? analyzerSettings.portLabel
            : (currentAnalyzerSettings.portLabel ?? ""),
      };
    }
    if (
      bluetoothPrinterSettings &&
      typeof bluetoothPrinterSettings === "object" &&
      !Array.isArray(bluetoothPrinterSettings)
    ) {
      const currentBluetoothSettings = device.bluetoothPrinterSettings?.toObject
        ? device.bluetoothPrinterSettings.toObject()
        : device.bluetoothPrinterSettings || {};

      device.bluetoothPrinterSettings = {
        autoConnect:
          bluetoothPrinterSettings.autoConnect !== undefined
            ? bluetoothPrinterSettings.autoConnect
            : (currentBluetoothSettings.autoConnect ?? true),
        selectedPrinter:
          bluetoothPrinterSettings.selectedPrinter !== undefined
            ? bluetoothPrinterSettings.selectedPrinter
            : (currentBluetoothSettings.selectedPrinter ?? ""),
        printerDeviceId:
          bluetoothPrinterSettings.printerDeviceId !== undefined
            ? bluetoothPrinterSettings.printerDeviceId
            : (currentBluetoothSettings.printerDeviceId ?? ""),
        serviceUuid:
          bluetoothPrinterSettings.serviceUuid !== undefined
            ? bluetoothPrinterSettings.serviceUuid
            : (currentBluetoothSettings.serviceUuid ?? ""),
        receipt:
          bluetoothPrinterSettings.receipt !== undefined
            ? bluetoothPrinterSettings.receipt
            : (currentBluetoothSettings.receipt ?? true),
        milkType:
          bluetoothPrinterSettings.milkType !== undefined
            ? bluetoothPrinterSettings.milkType
            : (currentBluetoothSettings.milkType ?? true),
        fat:
          bluetoothPrinterSettings.fat !== undefined
            ? bluetoothPrinterSettings.fat
            : (currentBluetoothSettings.fat ?? true),
        snf:
          bluetoothPrinterSettings.snf !== undefined
            ? bluetoothPrinterSettings.snf
            : (currentBluetoothSettings.snf ?? true),
        clr:
          bluetoothPrinterSettings.clr !== undefined
            ? bluetoothPrinterSettings.clr
            : (currentBluetoothSettings.clr ?? true),
        water:
          bluetoothPrinterSettings.water !== undefined
            ? bluetoothPrinterSettings.water
            : (currentBluetoothSettings.water ?? true),
        qty:
          bluetoothPrinterSettings.qty !== undefined
            ? bluetoothPrinterSettings.qty
            : (currentBluetoothSettings.qty ?? true),
        rate:
          bluetoothPrinterSettings.rate !== undefined
            ? bluetoothPrinterSettings.rate
            : (currentBluetoothSettings.rate ?? true),
        amount:
          bluetoothPrinterSettings.amount !== undefined
            ? bluetoothPrinterSettings.amount
            : (currentBluetoothSettings.amount ?? true),
        incentive:
          bluetoothPrinterSettings.incentive !== undefined
            ? bluetoothPrinterSettings.incentive
            : (currentBluetoothSettings.incentive ?? true),
        totalAmount:
          bluetoothPrinterSettings.totalAmount !== undefined
            ? bluetoothPrinterSettings.totalAmount
            : (currentBluetoothSettings.totalAmount ?? true),
      };
    }

    await device.save();

    res.json({
      message: "Device updated successfully",
      device: {
        deviceid: device.deviceid,
        dairyCode: device.dairyCode,
        status: device.status,
        email: device.email,
        rateChartIds: device.rateChartIds,
        effectiveDates: device.effectiveDates,
        serverSettings: device.serverSettings,
        weighingScaleSettings: device.weighingScaleSettings,
        analyzerSettings: device.analyzerSettings,
        bluetoothPrinterSettings: device.bluetoothPrinterSettings,
      },
    });
  } catch (err) {
    console.error("Error updating device:", err);

    if (err.code === 11000 && err.keyPattern?.email) {
      return res.status(400).json({ error: "Email already exists" });
    }

    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;

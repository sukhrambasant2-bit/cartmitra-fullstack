#!/bin/bash
BACKUP_DIR="/sdcard/Ecom_Backups"
SOURCE_DIR="$HOME/ecom-backend"
TIMESTAMP=$(date +"%Y-%m-%d_%H-%M-%S")

tar -czf "$BACKUP_DIR/ecom_backup_$TIMESTAMP.tar.gz" -C "$SOURCE_DIR" .
echo "📦 Local Backup Successful: ecom_backup_$TIMESTAMP.tar.gz"

---
description: Install and start MongoDB Community Edition on macOS
---

1. Tap the MongoDB Homebrew Tap
   ```bash
   brew tap mongodb/brew
   ```

2. Install MongoDB Community Edition
   ```bash
   brew install mongodb-community@7.0
   ```

3. Start MongoDB as a Service
   ```bash
   brew services start mongodb-community@7.0
   ```

4. Verify Installation
   You can check if MongoDB is running by checking the services list:
   ```bash
   brew services list
   ```
   Or by connecting to the shell:
   ```bash
   mongosh
   ```

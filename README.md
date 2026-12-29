# Orderly

**Orderly is an admin dashboard for managing orders and customers. Data is stored in Supabase (PostgreSQL).**

## 🖥️ Desktop Preview

<p align="center">
    <img
    src="./docs/screenshots/dashboard-desktop.png"
    width="850"
    alt="dashboard on desktop"
    />
</p>

## 📱 Mobile Preview

<p align="center">
    <img
    src="./docs/screenshots/dashboard-mobile.png"
    width="350"
    alt="dashboard on mobile"
    />
</p>

## Features

- Statistics for sales, customers and orders
- Search, status filter and sorting by amount
- Order creation, updating and deletion
- Responsive layout

## Tech Stack

- React
- Next.js (App Router, Route Handlers)
- TypeScript
- Supabase (PostgreSQL)
- Tailwind CSS

## Prerequisites

- Install [Node.js v26](https://nodejs.org/en/download) for using npm
- Install [Git](https://git-scm.com)
- Create a project in [Supabase](https://supabase.com), if you don't have an account yet, create one

## Installation

**1. Clone the code**

    ```bash
    git clone https://github.com/Aqajani/orderly.git
    cd orderly
    ```

**2. Install dependencies**

    ```bash
    npm install
    ```

**3. Open the SQL Editor in your Supabase project and run the contents of the SQL files in the `db` folder in the following order:**

- `01_customers.sql`
- `02_orders.sql`
- `03_seed_data.sql`
- `04_grant_crud_to_role.sql`
- `05_create_order_function.sql`

**4. Create the `.env.local` file by copying `.env.example`.**

In your Supabase project, click **Connect**, select **Server Build APIs**, and copy your `SUPABASE_URL` and `SUPABASE_SECRET_KEY`. Then, open `.env.local` and replace the placeholder values with your actual credentials.

**Warning:** Never commit `.env.local` to version control or expose your `SUPABASE_SECRET_KEY`. Keep secret keys on the server side only.

**5. Start dev server**

    ```bash
    npm run dev
    ```

**6. Visit `http://localhost:3000`**

## Roadmap

- [x] Order management admin dashboard
- [ ] Polish the dashboard UI
- [ ] Authentication
- [ ] Landing page

## Known Limitations

- Authentication has not been implemented yet. As a result, anyone with access to the project can change the data. For this reason, the project has not been deployed yet.

## License

[MIT](LICENSE)

# E-Commerce Website

A role-based e-commerce frontend built with Next.js 16, React 19, TypeScript, Tailwind CSS, React Query, Axios, Zustand, shadcn-style UI components, and Sonner toast notifications.

The application supports public product browsing, authentication, customer cart and wishlist flows, admin dashboards, seller dashboards, product inventory management, category management, user management, and vendor approval workflows.

## Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Main Features](#main-features)
- [User Roles](#user-roles)
- [Routes](#routes)
- [Project Structure](#project-structure)
- [Modules](#modules)
- [State Management](#state-management)
- [API Layer](#api-layer)
- [Environment Variables](#environment-variables)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Development Notes](#development-notes)

## Project Overview

This project is the frontend for an e-commerce marketplace. It connects to a backend API through Axios and uses React Query for server-state fetching, caching, mutations, and cache invalidation.

The app is organized with Next.js App Router routes inside `src/app` and feature-specific business logic inside `src/features`. Shared UI, layout, hooks, utilities, stores, and API configuration are kept outside route files so pages stay focused on routing.

Core application areas:

- Public storefront for browsing products.
- Product detail pages.
- Authentication and password recovery.
- Customer cart and wishlist.
- Admin dashboard and analytics.
- Seller dashboard and seller analytics.
- Product inventory management.
- Category management.
- User management.
- Vendor approval workflow.
- Profile and password management.

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | Next.js `16.2.0` |
| UI Library | React `19.2.4`, React DOM `19.2.4` |
| Language | TypeScript |
| Styling | Tailwind CSS v4, `tw-animate-css` |
| UI Components | shadcn-style components, Base UI, custom reusable components |
| Icons | `lucide-react` |
| Data Fetching | `@tanstack/react-query` |
| HTTP Client | `axios` |
| Client State | `zustand` |
| Validation | `zod` |
| Notifications | `sonner` |
| Linting | ESLint 9 with Next.js config |

## Main Features

- Product listing with search, category filtering, sorting, and pagination.
- Product detail route using dynamic routing.
- Authentication with login, register, forgot password, and reset password forms.
- Token-based authenticated API calls through Axios interceptors.
- Persistent auth state using localStorage.
- Cart with quantity updates, remove action, subtotal calculation, and checkout button UI.
- Wishlist with product cards and item count.
- Admin dashboard with summary cards and charts.
- Seller dashboard with seller metrics and pending order table.
- Admin user list with search, role filtering, pagination, edit, and delete.
- Vendor list with approval status filtering, approve, and reject actions.
- Category CRUD with modal forms and delete confirmation.
- Product inventory CRUD for approved sellers and admin inventory visibility.
- Shared sidebar navigation controlled by user role.
- Shared tables, pagination, dialogs, inputs, dropdowns, sheets, tooltips, and skeleton components.

## User Roles

The frontend supports three role types:

| Role | Description |
| --- | --- |
| `USER` | Standard customer account. Can browse products and use customer shopping features. |
| `SELLER` | Vendor account. Can access seller dashboard and manage products after admin approval. |
| `ADMIN` | Platform administrator. Can access dashboard, user management, vendor approvals, category management, and product inventory. |

Seller-specific access also depends on `isApprovedVendor`.

- Approved sellers can create and manage products.
- Pending sellers see approval warning messages.
- Admins can approve or reject vendors.

## Routes

The app uses the Next.js App Router under `src/app`.

| Route | File | Purpose |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Public storefront product listing. |
| `/login` | `src/app/login/page.tsx` | Login page. |
| `/register` | `src/app/register/page.tsx` | Registration page. |
| `/forgot-password` | `src/app/forgot-password/page.tsx` | Forgot password request page. |
| `/reset-password` | `src/app/reset-password/page.tsx` | Reset password page. |
| `/product/[id]` | `src/app/product/[id]/page.tsx` | Product detail page. |
| `/cart` | `src/app/cart/page.tsx` | Shopping cart page. |
| `/wishlist` | `src/app/wishlist/page.tsx` | Wishlist page. |
| `/profile` | `src/app/profile/page.tsx` | Profile, change password, and reset password tabs. |
| `/dashboard` | `src/app/dashboard/page.tsx` | Admin analytics dashboard. |
| `/seller-dashboard` | `src/app/seller-dashboard/page.tsx` | Seller analytics and pending orders. |
| `/products` | `src/app/products/page.tsx` | Product inventory management. |
| `/category` | `src/app/category/page.tsx` | Category management. |
| `/user-management` | `src/app/user-management/page.tsx` | User management and vendor approval tabs. |

## Project Structure

```text
e-commerce-website/
+-- public/                         # Static assets served by Next.js
+-- src/
|   +-- app/                        # Next.js App Router routes and root layout
|   +-- components/                 # Shared app components and UI primitives
|   +-- config/                     # API endpoints, Axios instance, navigation config
|   +-- features/                   # Feature modules and business UI
|   +-- hooks/                      # Generic React Query mutation/fetch hooks
|   +-- services/                   # Service helpers for product API calls
|   +-- stores/                     # Zustand stores
|   +-- utils/                      # Utility helpers
+-- components.json                 # shadcn/component configuration
+-- next.config.ts                  # Next.js configuration
+-- package.json                    # Scripts and dependencies
+-- postcss.config.mjs              # PostCSS/Tailwind setup
+-- tsconfig.json                   # TypeScript configuration
+-- README.md                       # Project documentation
```

## Modules

### Authentication Module

Location:

- `src/features/auth`
- `src/stores/use-auth-store.ts`

Responsibilities:

- Login user.
- Register user.
- Submit forgot password request.
- Submit reset password request.
- Fetch profile after login.
- Store auth token and user details.
- Provide logout functionality.

Important files:

| File | Purpose |
| --- | --- |
| `components/login-form.tsx` | Login form UI and submit flow. |
| `components/register-form.tsx` | Registration form UI. |
| `components/forgot-password-form.tsx` | Forgot password form UI. |
| `components/reset-password-form.tsx` | Reset password form UI. |
| `hooks/use-auth.ts` | Auth mutations and login/profile flow. |
| `types/index.ts` | Auth response types. |
| `stores/use-auth-store.ts` | Zustand auth store with localStorage persistence. |

API endpoints used:

- `POST /auth/login`
- `POST /auth/register`
- `POST /auth/forgot-password`
- `POST /auth/reset-password`
- `GET /users/profile`

### Storefront Module

Location:

- `src/app/page.tsx`
- `src/features/products`

Responsibilities:

- Display product grid.
- Fetch paginated products.
- Fetch categories for filtering.
- Search products.
- Filter products by category.
- Sort products.
- Navigate to product details.
- Add products to cart or wishlist through product cards.

Important files:

| File | Purpose |
| --- | --- |
| `src/app/page.tsx` | Storefront page. |
| `features/products/components/productCard.tsx` | Product card UI. |
| `features/products/components/filters.tsx` | Storefront filters. |
| `features/products/components/pagination.tsx` | Storefront pagination. |
| `features/products/hooks/use-product.ts` | Product queries and mutations. |

### Product Detail Module

Location:

- `src/app/product/[id]/page.tsx`
- `src/features/products/components/productDetail.tsx`

Responsibilities:

- Read product ID from the dynamic route.
- Fetch product details.
- Display title, image, category, description, price, and discount information.
- Provide cart and wishlist actions.

API endpoint used:

- `GET /products/:id`

### Cart Module

Location:

- `src/features/cart`
- `src/stores/store.ts`

Responsibilities:

- Display cart items.
- Add items to cart.
- Remove items from cart.
- Update item quantity.
- Calculate subtotal.
- Show empty cart state.

Important files:

| File | Purpose |
| --- | --- |
| `features/cart/index.tsx` | Cart page UI. |
| `features/cart/components/AddToCartButton.tsx` | Add-to-cart action component. |
| `features/cart/hooks/use-cart.ts` | Backend cart sync hooks. |
| `stores/store.ts` | Cart and wishlist Zustand store. |

API endpoints supported by the hook:

- `GET /cart`
- `POST /cart`
- `PATCH /cart/:productId`
- `DELETE /cart/:productId`

### Wishlist Module

Location:

- `src/features/wishlist`
- `src/stores/store.ts`

Responsibilities:

- Add products to wishlist.
- Remove products from wishlist.
- Display saved wishlist items.
- Show empty wishlist state.

Important files:

| File | Purpose |
| --- | --- |
| `features/wishlist/index.tsx` | Wishlist page UI. |
| `features/wishlist/components/WishlistButton.tsx` | Wishlist toggle button. |
| `stores/store.ts` | Wishlist state. |

### Admin Dashboard Module

Location:

- `src/features/dashboard`

Responsibilities:

- Display platform summary analytics.
- Display dashboard charts.
- Provide admin-level overview of users, inventory, and analytics.

Important files:

| File | Purpose |
| --- | --- |
| `features/dashboard/index.tsx` | Dashboard page UI. |
| `features/dashboard/hooks/use-dashboard.ts` | Summary and chart queries. |
| `features/dashboard/components/dashboardStatCard.tsx` | Summary cards. |
| `features/dashboard/components/dashboardCharts.tsx` | Chart visualizations. |
| `features/dashboard/types/index.ts` | Dashboard data types. |

API endpoints used:

- `GET /analytics/dashboard/summary`
- `GET /analytics/dashboard/charts`

### Seller Dashboard Module

Location:

- `src/features/seller-dashboard`

Responsibilities:

- Restrict seller dashboard to authenticated sellers or admins.
- Show pending approval warning for unapproved sellers.
- Show approved seller analytics.
- Display total products, sold products, pending order count, and pending orders table.

Important files:

| File | Purpose |
| --- | --- |
| `features/seller-dashboard/index.tsx` | Seller dashboard UI. |
| `features/seller-dashboard/hooks/use-seller-dashboard.ts` | Seller dashboard query. |

API endpoint used:

- `GET /analytics/seller/dashboard`

### Product Inventory Module

Location:

- `src/features/products`

Responsibilities:

- Manage product inventory.
- Search products.
- Filter products by category.
- Paginate product results.
- Create products.
- Edit products.
- Delete products.
- Restrict product creation to approved sellers.
- Show vendor information to admins.
- Invalidate product and analytics caches after changes.

Important files:

| File | Purpose |
| --- | --- |
| `features/products/index.tsx` | Product inventory page. |
| `features/products/components/productFormModal.tsx` | Create/edit product modal. |
| `features/products/components/productColumns.tsx` | Inventory table columns and row cells. |
| `features/products/hooks/use-product.ts` | Product CRUD queries and mutations. |

API endpoints used:

- `GET /products`
- `POST /products`
- `PATCH /products/:id`
- `DELETE /products/:id`
- `GET /products/:id`

### Category Module

Location:

- `src/features/category`

Responsibilities:

- Fetch product categories.
- Create categories.
- Edit categories.
- Delete categories.
- Paginate category table locally.
- Confirm category deletion before mutation.

Important files:

| File | Purpose |
| --- | --- |
| `features/category/index.tsx` | Category management page. |
| `features/category/components/categoryFormModal.tsx` | Create/edit category modal. |
| `features/category/hooks/use-category.ts` | Category queries and mutations. |

API endpoints used:

- `GET /categories`
- `POST /categories`
- `PATCH /categories/:id`
- `DELETE /categories/:id`

### User Management Module

Location:

- `src/features/user-management`

Responsibilities:

- List platform users.
- Search users.
- Filter users by role.
- Edit user role/status.
- Delete users.
- List vendors.
- Filter vendors by approval status.
- Approve vendors.
- Reject vendors.
- Paginate user and vendor lists.

Important files:

| File | Purpose |
| --- | --- |
| `features/user-management/index.tsx` | Main user management page and tab logic. |
| `features/user-management/components/userList.tsx` | User/vendor table UI. |
| `features/user-management/components/userFormModal.tsx` | User edit modal. |
| `features/user-management/hooks/user-management.ts` | User, vendor, profile, and approval queries/mutations. |
| `features/user-management/types/index.ts` | User management types. |

API endpoints used:

- `GET /users`
- `PATCH /users/:id`
- `DELETE /users/:id`
- `GET /users/vendors/list`
- `PATCH /users/vendors/:id/approval`
- `GET /users/vendors/sales`
- `GET /users/profile`

### Profile Module

Location:

- `src/features/profile`

Responsibilities:

- Redirect unauthenticated users to login.
- Fetch logged-in user profile.
- Display profile information.
- Update profile data through the profile details component.
- Change password.
- Reset password from the profile area.
- Keep the auth store user data synchronized.

Important files:

| File | Purpose |
| --- | --- |
| `features/profile/index.tsx` | Profile page with tab navigation. |
| `features/profile/components/profileDetails.tsx` | Profile information UI. |
| `features/profile/components/changePassword.tsx` | Change password UI. |
| `features/profile/components/resetPassword.tsx` | Reset password UI. |

### Layout and Navigation Module

Location:

- `src/app/layout.tsx`
- `src/components/navbar.tsx`
- `src/components/sidebar.tsx`
- `src/config/navigation.ts`

Responsibilities:

- Provide global app layout.
- Load Poppins font through `next/font/google`.
- Register React Query provider.
- Register tooltip and sidebar providers.
- Show global navbar.
- Show global toast notifications.
- Render role-based sidebar items.

Role-based sidebar items:

| Item | Route | Roles |
| --- | --- | --- |
| Dashboard | `/dashboard` | `ADMIN` |
| Seller Dashboard | `/seller-dashboard` | `SELLER` |
| Users | `/user-management?tab=users` | `ADMIN` |
| Vendor Approvals | `/user-management?tab=vendors` | `ADMIN` |
| Category Management | `/category` | `ADMIN` |
| Product Inventory | `/products` | `ADMIN`, `SELLER` |

### Shared Components Module

Location:

- `src/components`
- `src/components/ui`

Responsibilities:

- Provide reusable table layout.
- Provide pagination UI.
- Provide confirm delete and approve dialogs.
- Provide navbar and sidebar.
- Provide shadcn-style UI primitives.

Important shared components:

- `commonTable.tsx`
- `tablePagination.tsx`
- `confirmDeleteDialog.tsx`
- `confirmApproveDialog.tsx`
- `navbar.tsx`
- `sidebar.tsx`
- `providers.tsx`
- `ui/button.tsx`
- `ui/input.tsx`
- `ui/dialog.tsx`
- `ui/dropdown-menu.tsx`
- `ui/select.tsx`
- `ui/table.tsx`
- `ui/sidebar.tsx`
- `ui/sheet.tsx`
- `ui/skeleton.tsx`
- `ui/tooltip.tsx`

### Generic Hooks Module

Location:

- `src/hooks`

Responsibilities:

- Provide reusable GET, detail fetch, POST, PUT, PATCH, and DELETE hooks.
- Centralize common React Query patterns.
- Keep feature hooks smaller and more consistent.

Important files:

- `use-fetch-data.ts`
- `use-fetch-detail.ts`
- `use-post-data.ts`
- `use-put-data.ts`
- `use-patch-data.ts`
- `use-delete-data.ts`
- `use-mobile.ts`

### Config Module

Location:

- `src/config`

Responsibilities:

- Define API base URL.
- Define endpoint constants.
- Create configured Axios instance.
- Attach auth token to requests.
- Define sidebar navigation items.

Important files:

| File | Purpose |
| --- | --- |
| `config/api/endpoints.ts` | API endpoint constants and `NEXT_PUBLIC_API_BASE_URL`. |
| `config/instance/instance.ts` | Axios instance and request helpers. |
| `config/navigation.ts` | Role-based sidebar navigation config. |

### Services Module

Location:

- `src/services/api.ts`

Responsibilities:

- Provide direct product service helpers.
- Normalize different backend response shapes for product lists and product detail.

### Utilities Module

Location:

- `src/utils`

Responsibilities:

- Shared helper functions.
- Query string construction.
- Number-related helpers.

Important file:

- `utils/storage.ts` provides `buildQueryString(params)`.

## State Management

The project uses two Zustand stores.

### Auth Store

File:

- `src/stores/use-auth-store.ts`

Stores:

- `token`
- `user`
- `isAuthenticated`

Actions:

- `login(token, user)`
- `logout()`
- `setUser(user)`

Persistence:

- `auth_token` in localStorage.
- `auth_user` in localStorage.

### Cart and Wishlist Store

File:

- `src/stores/store.ts`

Stores:

- `cart`
- `wishlist`

Actions:

- `addToCart(product)`
- `removeFromCart(id)`
- `updateQuantity(id, quantity)`
- `addToWishlist(product)`
- `removeFromWishlist(id)`

## API Layer

The frontend expects a backend API URL from:

```env
NEXT_PUBLIC_API_BASE_URL=your_backend_api_url
```

The Axios instance is created in:

```text
src/config/instance/instance.ts
```

Every request uses:

```text
Content-Type: application/json
```

When an auth token exists, the Axios interceptor attaches:

```text
Authorization: Bearer <token>
```

Endpoint constants are defined in:

```text
src/config/api/endpoints.ts
```

## Environment Variables

Create a local environment file:

```bash
.env
```

Required variable:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:your-backend-port
```

Because this is a browser-facing Next.js variable, it must start with `NEXT_PUBLIC_`.

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Create `.env` and add:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:your-backend-port
```

### 3. Run the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### 4. Build for production

```bash
npm run build
```

### 5. Start production server

```bash
npm run start
```

## Available Scripts

| Script | Command | Purpose |
| --- | --- | --- |
| `dev` | `next dev` | Start the local development server. |
| `build` | `next build` | Build the app for production. |
| `start` | `next start` | Start the production server. |
| `lint` | `eslint` | Run ESLint checks. |

## Path Aliases

The project uses the `@/*` alias:

```json
"@/*": ["./src/*"]
```

Example:

```ts
import { ENDPOINTS } from "@/config/api/endpoints";
```

## Backend API Summary

The frontend currently references these backend areas:

| Area | Endpoints |
| --- | --- |
| Auth | `/auth/login`, `/auth/register`, `/auth/forgot-password`, `/auth/reset-password` |
| Profile | `/users/profile` |
| Users | `/users`, `/users/:id` |
| Vendors | `/users/vendors/list`, `/users/vendors/:id/approval`, `/users/vendors/sales` |
| Categories | `/categories`, `/categories/:id` |
| Products | `/products`, `/products/:id` |
| Analytics | `/analytics/dashboard/summary`, `/analytics/dashboard/charts`, `/analytics/platform`, `/analytics/seller/dashboard` |
| Cart | `/cart`, `/cart/:productId` |

## Development Notes

- This project uses the Next.js App Router with route files under `src/app`.
- Shared feature code is kept in `src/features` instead of being colocated directly inside route folders.
- Most pages are client components because they depend on React Query, Zustand, browser storage, or client-side navigation.
- Auth is token based and stored in localStorage.
- React Query cache keys are grouped by module, for example `products`, `categories`, `users`, `analytics`, and `cart`.
- Product and analytics queries are invalidated after product create, update, and delete operations.
- Category queries are invalidated after category create, update, and delete operations.
- User queries are invalidated after user updates, deletes, and vendor approval changes.
- UI notifications are handled with Sonner.
- The current package name in `package.json` is `e-commerce-websitee`.

## Future Improvements

- Add route guards/middleware for role-based page access.
- Persist cart and wishlist across browser refreshes.
- Complete checkout and order placement flow.
- Add order history for customers.
- Add product image upload support.
- Add automated tests for hooks and feature workflows.
- Add loading and error route files for a richer App Router experience.
- Add deployment documentation for the backend and frontend together.

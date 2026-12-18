# QuickNotes — Full-Stack Project (Spring Boot + Angular 14 + MySQL + Spring Security)

فكرة المشروع: تطبيق **ملاحظات شخصية (QuickNotes)** — كل مستخدم بيعمل حساب ويسجل دخول (بـ Spring Security + تشفير باسورد BCrypt)، ويضيف ملاحظاته، يثبّتها (Pin)، يمسحها، ويتصفحها بـ Pagination.

---

## 1. خطوات التشغيل (3 خطوات بس)

### أ) قاعدة البيانات (MySQL)
1. افتح MySQL Workbench أو Terminal وشغّل ملف `database/schema.sql`.
2. لو باسورد الـ `root` عندك غير `1234`، عدّله في `notes-backend/src/main/resources/application.properties`.

### ب) الباك إند (Spring Boot — Java 17)
```bash
cd notes-backend
mvn spring-boot:run
```
هيرن على `http://localhost:8080`.

### ج) الفرونت إند (Angular 14 — Node 16)
```bash
cd notes-frontend
npm install
ng serve --open
```
هيفتح على `http://localhost:4200`.

---

## 2. خريطة مفاهيم المحاضرات في المشروع (عشان المناقشة مع الدكتور)

| المحاضرة | المفهوم | مكانه في المشروع |
|---|---|---|
| **Session 02** | IoC, DI, ComponentScan, Layered Architecture, Maven | `QuickNotesApplication.java`, `pom.xml`, مجلدات `controller / service / repository` |
| **Session 03** | Interface + Impl, Constructor Injection, JPA, Hibernate, MySQL | `NoteService` + `NoteServiceImpl`, `NoteRepository extends JpaRepository`, `application.properties` |
| **Lecture 04** | User Entity, Lombok `@Getter/@Setter`, `@JsonProperty(WRITE_ONLY)`, `@PathVariable`, `@RequestParam` | `User.java` (الباسورد `WRITE_ONLY`), `UserController`, `NoteController` (`/by-id?id=` و `/{id}`) |
| **Lecture 05** | SQL Foreign Key, `@Column(name = "user_id")`, `Page<T>`, `Pageable`, `PageRequest.of()`, `defaultValue` | `database/schema.sql`, `Note.java`, `NoteRepository.findByUserId`, `NoteServiceImpl`, `NoteController` |
| **Security** | Spring Security (`SecurityFilterChain`), `BCryptPasswordEncoder`, `UserDetailsService`, HTTP Basic Auth + CORS | `security/SecurityConfig.java`, `AuthController.java`, `auth.service.ts` |
| **Lecture 07** | Angular 14, `NgModule`, `HttpClientModule`, `FormsModule`, Routing, Service (`providedIn: 'root'`), `Observable/subscribe`, `*ngIf`, `*ngFor`, `[(ngModel)]`, `@CrossOrigin` | كل مجلد `notes-frontend/src/app/` |

---

## 3. تجربة سريعة بـ Postman
1. **Register (مفتوح بدون auth):** `POST http://localhost:8080/api/auth/register`
   ```json
   { "firstName": "Adham", "lastName": "Ali", "email": "adham@test.com", "password": "123" }
   ```
2. **Create Note (باستخدام Basic Auth: `adham@test.com` / `123`):** `POST http://localhost:8080/api/notes`
   ```json
   { "title": "First Note", "content": "Spring Boot + Angular", "pinned": false, "userId": 1 }
   ```
3. **Get Paginated Notes (Basic Auth):**
   `GET http://localhost:8080/api/notes/user/1?pageNumber=0&pageSize=5`

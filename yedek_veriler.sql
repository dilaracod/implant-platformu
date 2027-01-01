--
-- PostgreSQL database dump
--

\restrict uvC0lpjahgblz3ipTDm7sURAee5MKhbCh5s34OSEArtCq3jx5f7g6cTideby6BG

-- Dumped from database version 16.16
-- Dumped by pg_dump version 16.16

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Data for Name: patients; Type: TABLE DATA; Schema: public; Owner: admin
--

INSERT INTO public.patients (id, full_name, age, bone_type, smoking) VALUES (5, 'R─▒zgar  Baran', 23, 'D2', false);
INSERT INTO public.patients (id, full_name, age, bone_type, smoking) VALUES (6, 'Ahmet Y─▒lmaz', 82, 'D1', false);
INSERT INTO public.patients (id, full_name, age, bone_type, smoking) VALUES (7, 'Hasibe ta┼şk─▒ran', 47, 'D3', true);
INSERT INTO public.patients (id, full_name, age, bone_type, smoking) VALUES (8, 'Edanur A─şlam─▒┼ş', 18, 'D4', false);
INSERT INTO public.patients (id, full_name, age, bone_type, smoking) VALUES (9, 'Esma  Ruken Artan', 19, 'D2', false);
INSERT INTO public.patients (id, full_name, age, bone_type, smoking) VALUES (10, 'g├╝lnaz bayar', 22, 'D4', false);


--
-- Data for Name: implants; Type: TABLE DATA; Schema: public; Owner: admin
--

INSERT INTO public.implants (id, patient_id, implant_size, risk_score) VALUES (4, 5, '4.8x8mm', 15);
INSERT INTO public.implants (id, patient_id, implant_size, risk_score) VALUES (6, 5, '4.1x10mm', 15);
INSERT INTO public.implants (id, patient_id, implant_size, risk_score) VALUES (7, 5, '4.1x10mm', 15);
INSERT INTO public.implants (id, patient_id, implant_size, risk_score) VALUES (8, 5, '4.1x10mm', 15);
INSERT INTO public.implants (id, patient_id, implant_size, risk_score) VALUES (9, 5, '4.1x10mm', 15);
INSERT INTO public.implants (id, patient_id, implant_size, risk_score) VALUES (10, 5, '4.1x10mm', 15);
INSERT INTO public.implants (id, patient_id, implant_size, risk_score) VALUES (11, 5, '4.1x10mm', 15);
INSERT INTO public.implants (id, patient_id, implant_size, risk_score) VALUES (12, 5, '3.3x12mm', 15);
INSERT INTO public.implants (id, patient_id, implant_size, risk_score) VALUES (13, 9, '3.3x12mm', 15);
INSERT INTO public.implants (id, patient_id, implant_size, risk_score) VALUES (14, 9, '4.1x10mm', 15);
INSERT INTO public.implants (id, patient_id, implant_size, risk_score) VALUES (15, 9, '4.1x10mm', 15);
INSERT INTO public.implants (id, patient_id, implant_size, risk_score) VALUES (16, 9, '4.1x10mm', 15);
INSERT INTO public.implants (id, patient_id, implant_size, risk_score) VALUES (17, 9, '4.1x10mm', 15);
INSERT INTO public.implants (id, patient_id, implant_size, risk_score) VALUES (18, 9, '4.1x10mm', 15);
INSERT INTO public.implants (id, patient_id, implant_size, risk_score) VALUES (19, 9, '4.1x10mm', 15);
INSERT INTO public.implants (id, patient_id, implant_size, risk_score) VALUES (20, 9, '4.1x10mm', 15);
INSERT INTO public.implants (id, patient_id, implant_size, risk_score) VALUES (21, 7, '3.3x12mm', 55);
INSERT INTO public.implants (id, patient_id, implant_size, risk_score) VALUES (22, 7, '3.3x12mm', 55);
INSERT INTO public.implants (id, patient_id, implant_size, risk_score) VALUES (23, 7, '4.1x10mm', 55);
INSERT INTO public.implants (id, patient_id, implant_size, risk_score) VALUES (24, 7, '4.1x10mm', 55);
INSERT INTO public.implants (id, patient_id, implant_size, risk_score) VALUES (25, 7, '4.1x10mm', 55);


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: admin
--

INSERT INTO public.users (id, email, password_hash, role) VALUES (1, 'string', '$2b$12$JcB2x2jxXAoQmqg0XzyqF.2JC8EYBo4njEIx7.LyBYHAArBd6YUae', 'Admin');
INSERT INTO public.users (id, email, password_hash, role) VALUES (2, 'hekim@klinik.com', '$2b$12$wk6vpaANsSO841dzoTktuuG0EFvoHlXNpLDJjkIkS64jubG2eIpUC', 'Hekim');
INSERT INTO public.users (id, email, password_hash, role) VALUES (3, 'hasta@klinik.com', '$2b$12$ef5WxGSwHAZbQh3aOXsX5O7XHjHH4.lo85jRNiz.vEkaUvRGuTGLm', 'Hasta');


--
-- Name: implants_id_seq; Type: SEQUENCE SET; Schema: public; Owner: admin
--

SELECT pg_catalog.setval('public.implants_id_seq', 25, true);


--
-- Name: patients_id_seq; Type: SEQUENCE SET; Schema: public; Owner: admin
--

SELECT pg_catalog.setval('public.patients_id_seq', 10, true);


--
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: admin
--

SELECT pg_catalog.setval('public.users_id_seq', 3, true);


--
-- PostgreSQL database dump complete
--

\unrestrict uvC0lpjahgblz3ipTDm7sURAee5MKhbCh5s34OSEArtCq3jx5f7g6cTideby6BG


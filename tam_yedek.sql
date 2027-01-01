--
-- PostgreSQL database dump
--

\restrict Hsq5WJBk412TgmenNMlMgwj2XttIpIvovOqyKnOgXCZ3L4ncAGYs3hwVsUYllM3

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

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: implants; Type: TABLE; Schema: public; Owner: admin
--

CREATE TABLE public.implants (
    id integer NOT NULL,
    patient_id integer,
    implant_size character varying,
    risk_score integer
);


ALTER TABLE public.implants OWNER TO admin;

--
-- Name: implants_id_seq; Type: SEQUENCE; Schema: public; Owner: admin
--

CREATE SEQUENCE public.implants_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.implants_id_seq OWNER TO admin;

--
-- Name: implants_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: admin
--

ALTER SEQUENCE public.implants_id_seq OWNED BY public.implants.id;


--
-- Name: patients; Type: TABLE; Schema: public; Owner: admin
--

CREATE TABLE public.patients (
    id integer NOT NULL,
    full_name character varying,
    age integer,
    bone_type character varying,
    smoking boolean
);


ALTER TABLE public.patients OWNER TO admin;

--
-- Name: patients_id_seq; Type: SEQUENCE; Schema: public; Owner: admin
--

CREATE SEQUENCE public.patients_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.patients_id_seq OWNER TO admin;

--
-- Name: patients_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: admin
--

ALTER SEQUENCE public.patients_id_seq OWNED BY public.patients.id;


--
-- Name: users; Type: TABLE; Schema: public; Owner: admin
--

CREATE TABLE public.users (
    id integer NOT NULL,
    email character varying,
    password_hash character varying,
    role character varying
);


ALTER TABLE public.users OWNER TO admin;

--
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: admin
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.users_id_seq OWNER TO admin;

--
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: admin
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- Name: implants id; Type: DEFAULT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.implants ALTER COLUMN id SET DEFAULT nextval('public.implants_id_seq'::regclass);


--
-- Name: patients id; Type: DEFAULT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.patients ALTER COLUMN id SET DEFAULT nextval('public.patients_id_seq'::regclass);


--
-- Name: users id; Type: DEFAULT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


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
-- Data for Name: patients; Type: TABLE DATA; Schema: public; Owner: admin
--

INSERT INTO public.patients (id, full_name, age, bone_type, smoking) VALUES (5, 'R─▒zgar  Baran', 23, 'D2', false);
INSERT INTO public.patients (id, full_name, age, bone_type, smoking) VALUES (6, 'Ahmet Y─▒lmaz', 82, 'D1', false);
INSERT INTO public.patients (id, full_name, age, bone_type, smoking) VALUES (7, 'Hasibe ta┼şk─▒ran', 47, 'D3', true);
INSERT INTO public.patients (id, full_name, age, bone_type, smoking) VALUES (8, 'Edanur A─şlam─▒┼ş', 18, 'D4', false);
INSERT INTO public.patients (id, full_name, age, bone_type, smoking) VALUES (9, 'Esma  Ruken Artan', 19, 'D2', false);
INSERT INTO public.patients (id, full_name, age, bone_type, smoking) VALUES (10, 'g├╝lnaz bayar', 22, 'D4', false);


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
-- Name: implants implants_pkey; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.implants
    ADD CONSTRAINT implants_pkey PRIMARY KEY (id);


--
-- Name: patients patients_pkey; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.patients
    ADD CONSTRAINT patients_pkey PRIMARY KEY (id);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: ix_implants_id; Type: INDEX; Schema: public; Owner: admin
--

CREATE INDEX ix_implants_id ON public.implants USING btree (id);


--
-- Name: ix_patients_id; Type: INDEX; Schema: public; Owner: admin
--

CREATE INDEX ix_patients_id ON public.patients USING btree (id);


--
-- Name: ix_users_email; Type: INDEX; Schema: public; Owner: admin
--

CREATE UNIQUE INDEX ix_users_email ON public.users USING btree (email);


--
-- Name: ix_users_id; Type: INDEX; Schema: public; Owner: admin
--

CREATE INDEX ix_users_id ON public.users USING btree (id);


--
-- Name: implants implants_patient_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.implants
    ADD CONSTRAINT implants_patient_id_fkey FOREIGN KEY (patient_id) REFERENCES public.patients(id);


--
-- PostgreSQL database dump complete
--

\unrestrict Hsq5WJBk412TgmenNMlMgwj2XttIpIvovOqyKnOgXCZ3L4ncAGYs3hwVsUYllM3


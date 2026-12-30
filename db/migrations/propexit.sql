-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: db
-- Generation Time: Dec 29, 2026 at 08:29 AM
-- Server version: 11.4.14-MariaDB-ubu2404
-- PHP Version: 8.3.38

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `propexit`
--

-- --------------------------------------------------------

--
-- Table structure for table `accounts`
--

CREATE TABLE `accounts` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `email` varchar(254) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  `full_name` varchar(120) NOT NULL,
  `password_hash` varchar(255) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  `role` enum('admin','staff') NOT NULL DEFAULT 'staff',
  `active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `accounts`
--

INSERT INTO `accounts` (`id`, `email`, `full_name`, `password_hash`, `role`, `active`, `created_at`, `updated_at`) VALUES
(1, 'admin@propexit.local', 'PropExit Administrator', '$2b$12$5MVk6cXpqjbwbA4A4fVj6.8epK.RYTx7YTNFH8JAjUKCgRiN5Zv7G', 'admin', 1, '2026-12-22 06:50:47', '2026-12-22 06:50:47'),
(2, 'staff-one@propexit.local', 'Staff One', '$2b$12$RRHGbUuF6fPBamBpl6SIhuOSG6dgOc1.bS4gAaLU7VNuXEv7SXPkW', 'staff', 1, '2026-12-22 06:50:48', '2026-12-22 06:50:48'),
(3, 'staff-two@propexit.local', 'Staff Two', '$2b$12$7mGcuoG.iOryc5biFzLYjemVNVaYWWvjopkw2KY8OpHYwGWF65Stu', 'staff', 1, '2026-12-22 06:50:48', '2026-12-22 06:50:48'),
(4, 'staff-reassignment-a@propexit.local', 'Reassignment A', '$2b$12$GNl/lRUzFlRYRO1./96u..fyzw9fnBlOIh2HBHAwYM8ve9zLrieya', 'staff', 1, '2026-12-22 06:52:05', '2026-12-22 06:52:05'),
(5, 'staff-reassignment-b@propexit.local', 'Reassignment B', '$2b$12$i2oAemGyVViIaA/irai9LeGQU/45.F5mGkSprP91lQz.PyFRJOpHO', 'staff', 0, '2026-12-22 06:52:06', '2026-12-22 06:52:06'),
(6, 'case-a@example.test', 'Case Staff A', '$2b$12$3hM3Yiicp176DAASYipdVujmmkBEtxdnERJhpXFcYYRttvXFPt4K2', 'staff', 1, '2026-12-22 10:47:16', '2026-12-22 10:47:16'),
(7, 'case-b@example.test', 'Case Staff B', '$2b$12$mX441tgThfrA3dGiqJWWXeE23e81CFah4Kf1zGbkS62aMlcaNNxHC', 'staff', 1, '2026-12-22 10:47:16', '2026-12-22 10:47:16'),
(8, 'staff@propexit.local', 'Staff', '$2b$12$qu1Mx3a2AaHjvywLGeRqFekc6TQMP63dEsjCOgd3kf6BH8dl..l.G', 'staff', 1, '2026-12-22 11:23:11', '2026-12-22 11:23:11');

-- --------------------------------------------------------

--
-- Table structure for table `audit_events`
--

CREATE TABLE `audit_events` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `actor_account_id` bigint(20) UNSIGNED DEFAULT NULL,
  `actor_email` varchar(254) CHARACTER SET ascii COLLATE ascii_bin DEFAULT NULL,
  `action` varchar(80) NOT NULL,
  `target_type` varchar(40) NOT NULL,
  `target_id` varchar(150) NOT NULL,
  `details` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`details`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `audit_events`
--

INSERT INTO `audit_events` (`id`, `actor_account_id`, `actor_email`, `action`, `target_type`, `target_id`, `details`, `created_at`) VALUES
(1, 1, NULL, 'account.created', 'account', '2', '{\"role\":\"staff\",\"active\":true}', '2026-12-22 06:50:48'),
(2, 1, NULL, 'account.created', 'account', '3', '{\"role\":\"staff\",\"active\":true}', '2026-12-22 06:50:48'),
(3, 1, NULL, 'case.assignment-or-triage.updated', 'consultation_case', 'PX-E3A2602327504860AE62', '{\"assigneeAccountId\":2,\"status\":\"in-review\",\"priority\":\"urgent\"}', '2026-12-22 06:50:48'),
(4, 1, NULL, 'case.assignment-or-triage.updated', 'consultation_case', 'PX-E3A2602327504860AE62', '{\"assigneeAccountId\":3,\"status\":\"in-review\",\"priority\":\"urgent\"}', '2026-12-22 06:51:46'),
(5, 1, NULL, 'account.created', 'account', '4', '{\"role\":\"staff\",\"active\":true}', '2026-12-22 06:52:05'),
(6, 1, NULL, 'account.created', 'account', '5', '{\"role\":\"staff\",\"active\":true}', '2026-12-22 06:52:06'),
(7, 1, NULL, 'case.assignment-or-triage.updated', 'consultation_case', 'PX-E3A2602327504860AE62', '{\"assigneeAccountId\":4,\"status\":\"in-review\",\"priority\":\"urgent\"}', '2026-12-22 06:52:06'),
(8, 1, NULL, 'case.assignment-or-triage.updated', 'consultation_case', 'PX-E3A2602327504860AE62', '{\"assigneeAccountId\":5,\"status\":\"in-review\",\"priority\":\"urgent\"}', '2026-12-22 06:52:06'),
(9, 1, NULL, 'account.updated', 'account', '5', '{\"role\":null,\"active\":false}', '2026-12-22 06:52:06'),
(10, 1, NULL, 'enquiry.converted', 'case', 'PX-4FB46903622C4A169F58', '{\"sourceReference\":\"PX-115FDAAF81BC47CC9AB5\",\"clientId\":1}', '2026-12-22 10:33:26'),
(11, 1, NULL, 'case.note.added', 'case', '1', '{}', '2026-12-22 10:33:26'),
(12, 1, NULL, 'enquiry.converted', 'case', 'PX-815722C0C65C46E5BBFB', '{\"sourceReference\":\"PX-F9B9A960FAB44873997C\",\"clientId\":2}', '2026-12-22 10:35:02'),
(13, 1, NULL, 'case.note.added', 'case', '2', '{}', '2026-12-22 10:35:02'),
(14, 1, NULL, 'case.document.uploaded', 'case_document', '1', '{\"caseId\":2,\"category\":\"Evidence\",\"sizeBytes\":19}', '2026-12-22 10:35:02'),
(15, 1, NULL, 'case.document.downloaded', 'case_document', '1', '{\"caseId\":2}', '2026-12-22 10:35:02'),
(16, 1, NULL, 'case.document.downloaded', 'case_document', '1', '{\"caseId\":2}', '2026-12-22 10:37:09'),
(17, 1, NULL, 'account.created', 'account', '6', '{\"role\":\"staff\",\"active\":true}', '2026-12-22 10:47:16'),
(18, 1, NULL, 'account.created', 'account', '7', '{\"role\":\"staff\",\"active\":true}', '2026-12-22 10:47:16'),
(19, 1, NULL, 'case.assignment-or-triage.updated', 'consultation_case', 'PX-F9B9A960FAB44873997C', '{\"assigneeAccountId\":6,\"status\":\"in-review\",\"priority\":\"urgent\"}', '2026-12-22 10:49:06'),
(20, 1, NULL, 'proposal.created', 'proposal', '1', '{\"caseId\":2,\"type\":\"settlement\",\"version\":1}', '2026-12-22 10:50:59'),
(21, 1, NULL, 'proposal.milestone', 'proposal', '1', '{\"caseId\":2,\"milestone\":\"conditionally-accepted\",\"version\":1}', '2026-12-22 10:52:39'),
(22, 1, NULL, 'proposal.milestone', 'proposal', '1', '{\"caseId\":2,\"milestone\":\"formally-effective\",\"version\":1}', '2026-12-22 10:52:39'),
(23, 1, NULL, 'case.document.downloaded', 'case_document', '1', '{\"caseId\":2}', '2026-12-22 10:57:38'),
(24, 1, NULL, 'case.document.downloaded', 'case_document', '1', '{\"caseId\":2}', '2026-12-22 10:58:11'),
(25, 1, NULL, 'case.document.downloaded', 'case_document', '1', '{\"caseId\":2}', '2026-12-22 10:58:11'),
(26, 1, NULL, 'case.document.downloaded', 'case_document', '1', '{\"caseId\":2}', '2026-12-22 10:58:11'),
(27, 1, NULL, 'case.document.downloaded', 'case_document', '1', '{\"caseId\":2}', '2026-12-22 10:58:17'),
(28, 1, NULL, 'case.document.downloaded', 'case_document', '1', '{\"caseId\":2}', '2026-12-22 10:58:22'),
(29, 1, NULL, 'case.document.downloaded', 'case_document', '1', '{\"caseId\":2}', '2026-12-22 10:59:14'),
(30, 1, NULL, 'case.assignment-or-triage.updated', 'consultation_case', 'PX-F9B9A960FAB44873997C', '{\"assigneeAccountId\":6,\"status\":\"in-review\",\"priority\":\"urgent\"}', '2026-12-22 10:59:39'),
(31, 1, NULL, 'case.document.downloaded', 'case_document', '1', '{\"caseId\":2}', '2026-12-22 10:59:53'),
(32, 1, NULL, 'case.document.downloaded', 'case_document', '1', '{\"caseId\":2}', '2026-12-22 11:02:46'),
(33, 1, NULL, 'case.document.downloaded', 'case_document', '1', '{\"caseId\":2}', '2026-12-22 11:03:18'),
(34, 1, NULL, 'case.document.downloaded', 'case_document', '1', '{\"caseId\":2}', '2026-12-22 11:10:20'),
(35, 1, NULL, 'case.document.downloaded', 'case_document', '1', '{\"caseId\":2}', '2026-12-22 11:10:24'),
(36, 1, NULL, 'case.details.updated', 'case', '2', '{\"status\":\"in-progress\",\"originalDeadline\":\"2027-01-31\",\"noticeDeadline\":\"2027-01-15\"}', '2026-12-22 11:12:30'),
(37, 1, NULL, 'case.document.downloaded', 'case_document', '1', '{\"caseId\":2}', '2026-12-22 11:19:43'),
(38, 1, NULL, 'case.details.updated', 'case', '2', '{\"status\":\"in-progress\",\"originalDeadline\":\"2027-01-31\",\"noticeDeadline\":\"2027-01-15\"}', '2026-12-22 11:19:55'),
(39, 1, NULL, 'account.created', 'account', '8', '{\"role\":\"staff\",\"active\":true}', '2026-12-22 11:23:11'),
(40, 1, NULL, 'case.assignment-or-triage.updated', 'consultation_case', 'PX-9913D80E85314560A02F', '{\"assigneeAccountId\":8,\"status\":\"received\",\"priority\":\"routine\"}', '2026-12-22 11:35:15'),
(41, 1, NULL, 'case.assignment-or-triage.updated', 'consultation_case', 'PX-9913D80E85314560A02F', '{\"assigneeAccountId\":8,\"status\":\"received\",\"priority\":\"routine\"}', '2026-12-22 11:35:22'),
(42, 1, NULL, 'case.assignment-or-triage.updated', 'consultation_case', 'PX-9913D80E85314560A02F', '{\"assigneeAccountId\":8,\"status\":\"received\",\"priority\":\"routine\"}', '2026-12-22 11:35:26'),
(43, 1, NULL, 'case.assignment-or-triage.updated', 'consultation_case', 'PX-9913D80E85314560A02F', '{\"assigneeAccountId\":2,\"status\":\"received\",\"priority\":\"routine\"}', '2026-12-22 11:39:33'),
(44, 1, NULL, 'case.assignment-or-triage.updated', 'consultation_case', 'PX-9913D80E85314560A02F', '{\"assigneeAccountId\":8,\"status\":\"received\",\"priority\":\"routine\"}', '2026-12-22 11:40:47'),
(45, 1, NULL, 'enquiry.converted', 'case', 'PX-709C4C6D167A4FAE89AE', '{\"sourceReference\":\"PX-9913D80E85314560A02F\",\"clientId\":3}', '2026-12-22 11:41:44');

-- --------------------------------------------------------

--
-- Table structure for table `cases`
--

CREATE TABLE `cases` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `reference` varchar(23) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  `consultation_id` bigint(20) UNSIGNED NOT NULL,
  `client_id` bigint(20) UNSIGNED NOT NULL,
  `assignee_account_id` bigint(20) UNSIGNED DEFAULT NULL,
  `service` enum('sale-resale','purchase','grace-period','payment-plan','settlement','unsure') NOT NULL,
  `status` enum('open','in-progress','awaiting-client','awaiting-third-party','closed') NOT NULL DEFAULT 'open',
  `priority` enum('routine','urgent') NOT NULL DEFAULT 'routine',
  `next_action` varchar(500) NOT NULL DEFAULT '',
  `original_deadline` date DEFAULT NULL,
  `notice_deadline` date DEFAULT NULL,
  `version` int(10) UNSIGNED NOT NULL DEFAULT 1,
  `opened_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `cases`
--

INSERT INTO `cases` (`id`, `reference`, `consultation_id`, `client_id`, `assignee_account_id`, `service`, `status`, `priority`, `next_action`, `original_deadline`, `notice_deadline`, `version`, `opened_at`, `updated_at`) VALUES
(1, 'PX-4FB46903622C4A169F58', 3, 1, NULL, 'purchase', 'open', 'routine', '', NULL, NULL, 1, '2026-12-22 10:33:26', '2026-12-22 10:33:26'),
(2, 'PX-815722C0C65C46E5BBFB', 4, 2, 6, 'purchase', 'in-progress', 'routine', 'Coordinate the settlement evidence on time please', '2027-01-31', '2027-01-15', 3, '2026-12-22 10:35:02', '2026-12-22 11:19:55'),
(3, 'PX-709C4C6D167A4FAE89AE', 1, 3, 8, 'unsure', 'open', 'routine', '', NULL, NULL, 1, '2026-12-22 11:41:44', '2026-12-22 11:41:44');

-- --------------------------------------------------------

--
-- Table structure for table `case_documents`
--

CREATE TABLE `case_documents` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `case_id` bigint(20) UNSIGNED NOT NULL,
  `uploader_account_id` bigint(20) UNSIGNED NOT NULL,
  `category` varchar(60) NOT NULL,
  `original_filename` varchar(255) NOT NULL,
  `storage_key` char(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  `mime_type` varchar(100) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  `size_bytes` bigint(20) UNSIGNED NOT NULL,
  `status` enum('active','archived') NOT NULL DEFAULT 'active',
  `uploaded_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `archived_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `case_documents`
--

INSERT INTO `case_documents` (`id`, `case_id`, `uploader_account_id`, `category`, `original_filename`, `storage_key`, `mime_type`, `size_bytes`, `status`, `uploaded_at`, `archived_at`) VALUES
(1, 2, 1, 'Evidence', 'smoke.pdf', 'ddabef5f-d553-4105-a616-1650cf48762d', 'application/pdf', 19, 'active', '2026-12-22 10:35:02', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `case_events`
--

CREATE TABLE `case_events` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `case_id` bigint(20) UNSIGNED NOT NULL,
  `action` varchar(40) NOT NULL,
  `actor` varchar(254) NOT NULL,
  `details` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`details`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `case_events`
--

INSERT INTO `case_events` (`id`, `case_id`, `action`, `actor`, `details`, `created_at`) VALUES
(1, 1, 'submitted', 'public', '{\"service\":\"unsure\",\"priority\":\"routine\"}', '2026-12-21 09:47:37'),
(2, 2, 'submitted', 'public', '{\"service\":\"purchase\",\"priority\":\"routine\"}', '2026-12-22 06:50:48'),
(3, 2, 'triage.admin.updated', 'PropExit Administrator', '{\"before\":{\"status\":\"received\",\"priority\":\"routine\",\"assigneeAccountId\":null},\"after\":{\"status\":\"in-review\",\"priority\":\"urgent\",\"assigneeAccountId\":2},\"version\":2}', '2026-12-22 06:50:48'),
(4, 2, 'triage.admin.updated', 'PropExit Administrator', '{\"before\":{\"status\":\"in-review\",\"priority\":\"urgent\",\"assigneeAccountId\":2},\"after\":{\"status\":\"in-review\",\"priority\":\"urgent\",\"assigneeAccountId\":3},\"version\":3}', '2026-12-22 06:51:46'),
(5, 2, 'triage.admin.updated', 'PropExit Administrator', '{\"before\":{\"status\":\"in-review\",\"priority\":\"urgent\",\"assigneeAccountId\":3},\"after\":{\"status\":\"in-review\",\"priority\":\"urgent\",\"assigneeAccountId\":4},\"version\":4}', '2026-12-22 06:52:06'),
(6, 2, 'triage.admin.updated', 'PropExit Administrator', '{\"before\":{\"status\":\"in-review\",\"priority\":\"urgent\",\"assigneeAccountId\":4},\"after\":{\"status\":\"in-review\",\"priority\":\"urgent\",\"assigneeAccountId\":5},\"version\":5}', '2026-12-22 06:52:06'),
(7, 3, 'submitted', 'public', '{\"service\":\"purchase\",\"priority\":\"routine\"}', '2026-12-22 10:33:26'),
(8, 3, 'converted', 'PropExit Administrator', '{\"sourceReference\":\"PX-115FDAAF81BC47CC9AB5\",\"caseId\":1}', '2026-12-22 10:33:26'),
(9, 4, 'submitted', 'public', '{\"service\":\"purchase\",\"priority\":\"routine\"}', '2026-12-22 10:35:02'),
(10, 4, 'converted', 'PropExit Administrator', '{\"sourceReference\":\"PX-F9B9A960FAB44873997C\",\"caseId\":2}', '2026-12-22 10:35:02'),
(11, 4, 'triage.admin.updated', 'PropExit Administrator', '{\"before\":{\"status\":\"received\",\"priority\":\"routine\",\"assigneeAccountId\":null},\"after\":{\"status\":\"in-review\",\"priority\":\"urgent\",\"assigneeAccountId\":6},\"version\":3}', '2026-12-22 10:49:06'),
(12, 4, 'triage.admin.updated', 'PropExit Administrator', '{\"before\":{\"status\":\"in-review\",\"priority\":\"urgent\",\"assigneeAccountId\":6},\"after\":{\"status\":\"in-review\",\"priority\":\"urgent\",\"assigneeAccountId\":6},\"version\":4}', '2026-12-22 10:59:39'),
(13, 1, 'triage.admin.updated', 'PropExit Administrator', '{\"before\":{\"status\":\"received\",\"priority\":\"routine\",\"assigneeAccountId\":null},\"after\":{\"status\":\"received\",\"priority\":\"routine\",\"assigneeAccountId\":8},\"version\":2}', '2026-12-22 11:35:15'),
(14, 1, 'triage.admin.updated', 'PropExit Administrator', '{\"before\":{\"status\":\"received\",\"priority\":\"routine\",\"assigneeAccountId\":8},\"after\":{\"status\":\"received\",\"priority\":\"routine\",\"assigneeAccountId\":8},\"version\":3}', '2026-12-22 11:35:22'),
(15, 1, 'triage.admin.updated', 'PropExit Administrator', '{\"before\":{\"status\":\"received\",\"priority\":\"routine\",\"assigneeAccountId\":8},\"after\":{\"status\":\"received\",\"priority\":\"routine\",\"assigneeAccountId\":8},\"version\":4}', '2026-12-22 11:35:26'),
(16, 1, 'triage.admin.updated', 'PropExit Administrator', '{\"before\":{\"status\":\"received\",\"priority\":\"routine\",\"assigneeAccountId\":8},\"after\":{\"status\":\"received\",\"priority\":\"routine\",\"assigneeAccountId\":2},\"version\":5}', '2026-12-22 11:39:33'),
(17, 1, 'triage.admin.updated', 'PropExit Administrator', '{\"before\":{\"status\":\"received\",\"priority\":\"routine\",\"assigneeAccountId\":2},\"after\":{\"status\":\"received\",\"priority\":\"routine\",\"assigneeAccountId\":8},\"version\":6}', '2026-12-22 11:40:47'),
(18, 1, 'converted', 'PropExit Administrator', '{\"sourceReference\":\"PX-9913D80E85314560A02F\",\"caseId\":3}', '2026-12-22 11:41:44'),
(19, 5, 'submitted', 'public', '{\"service\":\"sale-resale\",\"priority\":\"urgent\"}', '2026-12-22 13:18:39'),
(20, 6, 'submitted', 'public', '{\"service\":\"purchase\",\"priority\":\"routine\"}', '2026-12-23 13:03:57'),
(21, 7, 'submitted', 'public', '{\"service\":\"purchase\",\"priority\":\"routine\"}', '2026-12-23 13:03:57');

-- --------------------------------------------------------

--
-- Table structure for table `case_followups`
--

CREATE TABLE `case_followups` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `case_id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(180) NOT NULL,
  `due_at` datetime DEFAULT NULL,
  `due_date` date DEFAULT NULL,
  `priority` enum('routine','high','urgent') NOT NULL DEFAULT 'routine',
  `owner_account_id` bigint(20) UNSIGNED NOT NULL,
  `status` enum('open','completed','cancelled','rescheduled') NOT NULL DEFAULT 'open',
  `note` varchar(1000) DEFAULT NULL,
  `version` int(10) UNSIGNED NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `case_notes`
--

CREATE TABLE `case_notes` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `case_id` bigint(20) UNSIGNED NOT NULL,
  `author_account_id` bigint(20) UNSIGNED NOT NULL,
  `body` text NOT NULL,
  `status` enum('active','corrected','archived') NOT NULL DEFAULT 'active',
  `corrected_from_id` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `case_notes`
--

INSERT INTO `case_notes` (`id`, `case_id`, `author_account_id`, `body`, `status`, `corrected_from_id`, `created_at`, `updated_at`) VALUES
(1, 1, 1, 'Initial conversion smoke-test note', 'active', NULL, '2026-12-22 10:33:26', '2026-12-22 10:33:26'),
(2, 2, 1, 'Initial conversion smoke-test note', 'active', NULL, '2026-12-22 10:35:02', '2026-12-22 10:35:02');

-- --------------------------------------------------------

--
-- Table structure for table `case_proposals`
--

CREATE TABLE `case_proposals` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `case_id` bigint(20) UNSIGNED NOT NULL,
  `type` enum('grace-period','revised-instalments','settlement') NOT NULL,
  `title` varchar(180) NOT NULL,
  `status` enum('draft','awaiting-client-approval','approved-to-send','sent-externally','countered','conditionally-accepted','formally-effective','declined','withdrawn') NOT NULL DEFAULT 'draft',
  `original_due_date` date DEFAULT NULL,
  `effective_date` date DEFAULT NULL,
  `current_version` int(10) UNSIGNED NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `case_proposals`
--

INSERT INTO `case_proposals` (`id`, `case_id`, `type`, `title`, `status`, `original_due_date`, `effective_date`, `current_version`, `created_at`, `updated_at`) VALUES
(1, 2, 'settlement', 'Settlement proposal', 'formally-effective', NULL, '2027-02-15', 1, '2026-12-22 10:50:59', '2026-12-22 10:52:39');

-- --------------------------------------------------------

--
-- Table structure for table `case_proposal_milestones`
--

CREATE TABLE `case_proposal_milestones` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `proposal_id` bigint(20) UNSIGNED NOT NULL,
  `proposal_version_id` bigint(20) UNSIGNED DEFAULT NULL,
  `milestone` enum('client-approved','external-sent','developer-response','countered','conditionally-accepted','evidence-verified','formally-effective','declined','withdrawn') NOT NULL,
  `evidence_summary` varchar(1000) DEFAULT NULL,
  `communication_summary` varchar(1000) DEFAULT NULL,
  `actor_account_id` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `case_proposal_milestones`
--

INSERT INTO `case_proposal_milestones` (`id`, `proposal_id`, `proposal_version_id`, `milestone`, `evidence_summary`, `communication_summary`, `actor_account_id`, `created_at`) VALUES
(1, 1, 1, 'conditionally-accepted', 'Written conditional acceptance received', NULL, 1, '2026-12-22 10:52:39'),
(2, 1, 1, 'formally-effective', 'Signed evidence verified', NULL, 1, '2026-12-22 10:52:39');

-- --------------------------------------------------------

--
-- Table structure for table `case_proposal_versions`
--

CREATE TABLE `case_proposal_versions` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `proposal_id` bigint(20) UNSIGNED NOT NULL,
  `version` int(10) UNSIGNED NOT NULL,
  `amount` decimal(12,2) DEFAULT NULL,
  `proposed_date` date DEFAULT NULL,
  `confirmed_date` date DEFAULT NULL,
  `assumptions` text DEFAULT NULL,
  `conditions` text DEFAULT NULL,
  `terms` text DEFAULT NULL,
  `client_approved_at` timestamp NULL DEFAULT NULL,
  `approved_by_account_id` bigint(20) UNSIGNED DEFAULT NULL,
  `created_by_account_id` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `case_proposal_versions`
--

INSERT INTO `case_proposal_versions` (`id`, `proposal_id`, `version`, `amount`, `proposed_date`, `confirmed_date`, `assumptions`, `conditions`, `terms`, `client_approved_at`, `approved_by_account_id`, `created_by_account_id`, `created_at`) VALUES
(1, 1, 1, 250000.00, '2027-01-31', '2027-02-15', 'Subject to evidence', 'Full payment', 'Settlement terms', NULL, NULL, 1, '2026-12-22 10:50:59');

-- --------------------------------------------------------

--
-- Table structure for table `clients`
--

CREATE TABLE `clients` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `full_name` varchar(120) NOT NULL,
  `email` varchar(254) CHARACTER SET ascii COLLATE ascii_bin DEFAULT NULL,
  `phone` varchar(35) CHARACTER SET ascii COLLATE ascii_bin DEFAULT NULL,
  `normalized_email` varchar(254) CHARACTER SET ascii COLLATE ascii_bin DEFAULT NULL,
  `normalized_phone` varchar(35) CHARACTER SET ascii COLLATE ascii_bin DEFAULT NULL,
  `source_record` varchar(150) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `clients`
--

INSERT INTO `clients` (`id`, `full_name`, `email`, `phone`, `normalized_email`, `normalized_phone`, `source_record`, `created_at`, `updated_at`) VALUES
(1, 'Case Smoke Client', 'case.smoke@example.test', NULL, 'case.smoke@example.test', NULL, '57ad7a09-f43f-4bc9-a63e-53a18b6d262a', '2026-12-22 10:33:26', '2026-12-22 10:33:26'),
(2, 'Case Smoke Client 2', 'case.smoke2@example.test', NULL, 'case.smoke2@example.test', NULL, 'fd62bcb2-9aea-4363-b01e-422616e6d6b5', '2026-12-22 10:35:02', '2026-12-22 10:35:02'),
(3, 'Abdullah', 'abm@gmail.com', '+971 52 773 2226', 'abm@gmail.com', '971527732226', '277ecbf0-690c-4d01-ae4c-e5d2a2d3cd1b', '2026-12-22 11:41:44', '2026-12-22 11:41:44');

-- --------------------------------------------------------

--
-- Table structure for table `consultation_cases`
--

CREATE TABLE `consultation_cases` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `reference` varchar(23) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  `request_id` char(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  `service` enum('sale-resale','purchase','grace-period','payment-plan','settlement','unsure') NOT NULL,
  `full_name` varchar(120) NOT NULL,
  `email` varchar(254) NOT NULL,
  `phone` varchar(35) DEFAULT NULL,
  `property_context` varchar(160) DEFAULT NULL,
  `summary` varchar(1000) DEFAULT NULL,
  `deadline` date DEFAULT NULL,
  `property_stage` enum('off-plan','completed','unsure') DEFAULT NULL,
  `transaction_stage` enum('exploring','reviewing','committed','other') DEFAULT NULL,
  `payment_status` enum('upcoming','overdue','unsure') DEFAULT NULL,
  `instalment_date` date DEFAULT NULL,
  `notice_received` enum('yes','no','unsure') DEFAULT NULL,
  `notice_deadline` date DEFAULT NULL,
  `status` enum('received','in-review','consultation-arranged','referred','closed') NOT NULL DEFAULT 'received',
  `priority` enum('routine','urgent') NOT NULL DEFAULT 'routine',
  `priority_reason` varchar(120) DEFAULT NULL,
  `assignee` varchar(254) DEFAULT NULL,
  `assignee_account_id` bigint(20) UNSIGNED DEFAULT NULL,
  `converted_client_id` bigint(20) UNSIGNED DEFAULT NULL,
  `converted_case_id` bigint(20) UNSIGNED DEFAULT NULL,
  `converted_at` timestamp NULL DEFAULT NULL,
  `legacy_assignee` varchar(254) DEFAULT NULL,
  `next_action` varchar(500) NOT NULL DEFAULT '',
  `privacy_version` varchar(32) NOT NULL,
  `version` int(10) UNSIGNED NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `conversion_status` enum('open','converted') NOT NULL DEFAULT 'open'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `consultation_cases`
--

INSERT INTO `consultation_cases` (`id`, `reference`, `request_id`, `service`, `full_name`, `email`, `phone`, `property_context`, `summary`, `deadline`, `property_stage`, `transaction_stage`, `payment_status`, `instalment_date`, `notice_received`, `notice_deadline`, `status`, `priority`, `priority_reason`, `assignee`, `assignee_account_id`, `converted_client_id`, `converted_case_id`, `converted_at`, `legacy_assignee`, `next_action`, `privacy_version`, `version`, `created_at`, `updated_at`, `conversion_status`) VALUES
(1, 'PX-9913D80E85314560A02F', '277ecbf0-690c-4d01-ae4c-e5d2a2d3cd1b', 'unsure', 'Abdullah', 'abm@gmail.com', '+971 52 773 2226', 'Jumeirah Late Towers', 'Hello this is the first test.', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'received', 'routine', NULL, 'Staff', 8, 3, 3, '2026-12-22 11:41:44', NULL, 'Please check into this', 'pilot-v1', 7, '2026-12-21 09:47:37', '2026-12-22 11:41:44', 'converted'),
(2, 'PX-E3A2602327504860AE62', '0858e681-e5a2-4d0f-9c55-9efb5278cb0e', 'purchase', 'Dashboard Test Client', 'test.client@example.test', NULL, NULL, NULL, NULL, 'off-plan', 'exploring', NULL, NULL, NULL, NULL, 'in-review', 'urgent', NULL, 'Reassignment B', 5, NULL, NULL, NULL, NULL, 'Reassigned to staff B', 'pilot-v1', 5, '2026-12-22 06:50:48', '2026-12-22 06:52:06', 'open'),
(3, 'PX-115FDAAF81BC47CC9AB5', '57ad7a09-f43f-4bc9-a63e-53a18b6d262a', 'purchase', 'Case Smoke Client', 'case.smoke@example.test', NULL, NULL, NULL, NULL, 'off-plan', 'exploring', NULL, NULL, NULL, NULL, 'received', 'routine', NULL, NULL, NULL, 1, 1, '2026-12-22 10:33:26', NULL, '', 'pilot-v1', 2, '2026-12-22 10:33:26', '2026-12-22 10:33:26', 'converted'),
(4, 'PX-F9B9A960FAB44873997C', 'fd62bcb2-9aea-4363-b01e-422616e6d6b5', 'purchase', 'Case Smoke Client 2', 'case.smoke2@example.test', NULL, NULL, NULL, NULL, 'off-plan', 'exploring', NULL, NULL, NULL, NULL, 'in-review', 'urgent', NULL, 'Case Staff A', 6, 2, 2, '2026-12-22 10:35:02', NULL, 'Proposal test', 'pilot-v1', 4, '2026-12-22 10:35:02', '2026-12-22 10:59:39', 'converted'),
(5, 'PX-E32F20C562ED4AE183A9', '5af877ab-c9ac-4588-8057-1f2ff564c85e', 'sale-resale', 'Test', 'marketing.mga777@gmail.com', '05666666', 'Jumeirah Beach Residence', 'Hello how are you doing?', '2026-12-17', 'completed', 'exploring', NULL, NULL, NULL, NULL, 'received', 'urgent', 'A reported deadline is due within three days or has passed', NULL, NULL, NULL, NULL, NULL, NULL, '', 'pilot-v1', 1, '2026-12-22 13:18:39', '2026-12-22 13:18:39', 'open'),
(6, 'PX-9FF5CD90A83F4468BFA3', '1c83a831-e25d-4563-aa78-131bf576c393', 'purchase', 'Fixture Client', 'fixture@example.test', NULL, NULL, 'Fixture submission', NULL, 'unsure', 'exploring', NULL, NULL, NULL, NULL, 'received', 'routine', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', 'pilot-v1', 1, '2026-12-23 13:03:57', '2026-12-23 13:03:57', 'open'),
(7, 'PX-1C7FE57E74E841ED853B', '4d2f9c33-3d06-486d-ba0d-2e2fd1b78a77', 'purchase', 'Fixture Client', 'fixture@example.test', NULL, NULL, 'Fixture submission', NULL, 'unsure', 'exploring', NULL, NULL, NULL, NULL, 'received', 'routine', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', 'pilot-v1', 1, '2026-12-23 13:03:57', '2026-12-23 13:03:57', 'open');

-- --------------------------------------------------------

--
-- Table structure for table `editorial_audit`
--

CREATE TABLE `editorial_audit` (
  `item` varchar(24) NOT NULL,
  `version` int(10) UNSIGNED NOT NULL,
  `actor` bigint(20) UNSIGNED DEFAULT NULL,
  `operation` varchar(24) NOT NULL,
  `recorded` datetime(3) NOT NULL,
  `payload` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`payload`))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

--
-- Dumping data for table `editorial_audit`
--

INSERT INTO `editorial_audit` (`item`, `version`, `actor`, `operation`, `recorded`, `payload`) VALUES
('grace', 0, NULL, 'cutover', '2026-12-24 06:55:30.441', '{\"slug\":\"request-developer-grace-period\",\"title\":\"How to request a developer grace period\",\"excerpt\":\"Start with the exact payment you are concerned about and a date you can realistically propose.\",\"author\":\"PropExit\",\"sections\":[{\"anchor\":\"checklist\",\"heading\":\"Your checklist\",\"lines\":[\"Find the current amount, stated due date and latest developer statement or notice.\",\"Ask whether a partial payment, charge or change to the next scheduled instalment would apply.\",\"Keep the written response and track the original deadline while the request is pending.\"],\"list\":true},{\"anchor\":\"project-status\",\"heading\":\"Check the project status\",\"lines\":[\"If you need to check the official status of a Dubai project, look it up separately from your payment statement.\"],\"list\":false}],\"sources\":[{\"label\":\"Dubai Land Department Project Status Enquiry\",\"url\":\"https://dubailand.gov.ae/en/eservices/real-estate-project-status-landing/\",\"publisher\":\"Dubai Land Department\",\"type\":\"official\",\"anchor\":\"project-status\"}],\"featured\":true,\"service\":true,\"related\":[]}'),
('notice', 0, NULL, 'seed', '2026-12-24 06:55:30.441', '{\"slug\":\"record-developer-payment-notice\",\"title\":\"How to record a developer payment notice\",\"excerpt\":\"Build a dated record of delivery, payment dates and supporting documents before discussing a grace period.\",\"author\":\"PropExit\",\"sections\":[{\"anchor\":\"delivery\",\"heading\":\"Save the original message\",\"lines\":[\"Keep the complete notice and attachments. Record the sender, delivery channel and the time you received it. For a portal message, save the delivery screen alongside the file.\"],\"list\":false},{\"anchor\":\"dates\",\"heading\":\"Put each date on its own line\",\"lines\":[\"Separate the date printed on the notice from the delivery date, payment due date and any response deadline. Copy the wording next to each date. Mark missing dates as unknown.\"],\"list\":false},{\"anchor\":\"payments\",\"heading\":\"Match the payment records\",\"lines\":[\"Add the instalment reference, amount requested and statement date. Attach any receipt with its payment date and reference. Note discrepancies to raise during the grace period discussion.\"],\"list\":false}],\"sources\":[],\"featured\":false,\"service\":true,\"related\":[\"grace\"]}');

-- --------------------------------------------------------

--
-- Table structure for table `editorial_editors`
--

CREATE TABLE `editorial_editors` (
  `account_id` bigint(20) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

--
-- Dumping data for table `editorial_editors`
--

INSERT INTO `editorial_editors` (`account_id`) VALUES
(1);

-- --------------------------------------------------------

--
-- Table structure for table `editorial_images`
--

CREATE TABLE `editorial_images` (
  `name` varchar(40) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  `uploaded_by` bigint(20) UNSIGNED NOT NULL,
  `uploaded_at` datetime(3) NOT NULL,
  `jpeg` mediumblob NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `editorial_items`
--

CREATE TABLE `editorial_items` (
  `id` varchar(24) NOT NULL,
  `version` int(10) UNSIGNED NOT NULL DEFAULT 0,
  `draft` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`draft`)),
  `kind` varchar(8) GENERATED ALWAYS AS (if(`id` = 'grace' or left(`id`,6) = 'guide-','guides','articles')) STORED,
  `creation_key` char(36) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

--
-- Dumping data for table `editorial_items`
--

INSERT INTO `editorial_items` (`id`, `version`, `draft`, `creation_key`) VALUES
('grace', 0, '{\"slug\":\"request-developer-grace-period\",\"title\":\"How to request a developer grace period\",\"excerpt\":\"Start with the exact payment you are concerned about and a date you can realistically propose.\",\"author\":\"PropExit\",\"sections\":[{\"anchor\":\"checklist\",\"heading\":\"Your checklist\",\"lines\":[\"Find the current amount, stated due date and latest developer statement or notice.\",\"Ask whether a partial payment, charge or change to the next scheduled instalment would apply.\",\"Keep the written response and track the original deadline while the request is pending.\"],\"list\":true},{\"anchor\":\"project-status\",\"heading\":\"Check the project status\",\"lines\":[\"If you need to check the official status of a Dubai project, look it up separately from your payment statement.\"],\"list\":false}],\"sources\":[{\"label\":\"Dubai Land Department Project Status Enquiry\",\"url\":\"https://dubailand.gov.ae/en/eservices/real-estate-project-status-landing/\",\"publisher\":\"Dubai Land Department\",\"type\":\"official\",\"anchor\":\"project-status\"}],\"featured\":true,\"service\":true,\"related\":[]}', NULL),
('notice', 0, '{\"slug\":\"record-developer-payment-notice\",\"title\":\"How to record a developer payment notice\",\"excerpt\":\"Build a dated record of delivery, payment dates and supporting documents before discussing a grace period.\",\"author\":\"PropExit\",\"sections\":[{\"anchor\":\"delivery\",\"heading\":\"Save the original message\",\"lines\":[\"Keep the complete notice and attachments. Record the sender, delivery channel and the time you received it. For a portal message, save the delivery screen alongside the file.\"],\"list\":false},{\"anchor\":\"dates\",\"heading\":\"Put each date on its own line\",\"lines\":[\"Separate the date printed on the notice from the delivery date, payment due date and any response deadline. Copy the wording next to each date. Mark missing dates as unknown.\"],\"list\":false},{\"anchor\":\"payments\",\"heading\":\"Match the payment records\",\"lines\":[\"Add the instalment reference, amount requested and statement date. Attach any receipt with its payment date and reference. Note discrepancies to raise during the grace period discussion.\"],\"list\":false}],\"sources\":[],\"featured\":false,\"service\":true,\"related\":[\"grace\"]}', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `editorial_paths`
--

CREATE TABLE `editorial_paths` (
  `path` varchar(100) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  `owner` varchar(24) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

--
-- Dumping data for table `editorial_paths`
--

INSERT INTO `editorial_paths` (`path`, `owner`) VALUES
('/guides/request-developer-grace-period', 'grace'),
('/articles/record-developer-payment-notice', 'notice');

-- --------------------------------------------------------

--
-- Table structure for table `editorial_revisions`
--

CREATE TABLE `editorial_revisions` (
  `item` varchar(24) NOT NULL,
  `version` int(10) UNSIGNED NOT NULL,
  `path` varchar(100) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  `copy` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`copy`)),
  `starts` datetime(3) NOT NULL,
  `ends` datetime(3) DEFAULT NULL,
  `cancelled` tinyint(1) NOT NULL DEFAULT 0,
  `modified` datetime(3) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

--
-- Dumping data for table `editorial_revisions`
--

INSERT INTO `editorial_revisions` (`item`, `version`, `path`, `copy`, `starts`, `ends`, `cancelled`, `modified`) VALUES
('grace', 0, '/guides/request-developer-grace-period', '{\"slug\":\"request-developer-grace-period\",\"title\":\"How to request a developer grace period\",\"excerpt\":\"Start with the exact payment you are concerned about and a date you can realistically propose.\",\"author\":\"PropExit\",\"sections\":[{\"anchor\":\"checklist\",\"heading\":\"Your checklist\",\"lines\":[\"Find the current amount, stated due date and latest developer statement or notice.\",\"Ask whether a partial payment, charge or change to the next scheduled instalment would apply.\",\"Keep the written response and track the original deadline while the request is pending.\"],\"list\":true},{\"anchor\":\"project-status\",\"heading\":\"Check the project status\",\"lines\":[\"If you need to check the official status of a Dubai project, look it up separately from your payment statement.\"],\"list\":false}],\"sources\":[{\"label\":\"Dubai Land Department Project Status Enquiry\",\"url\":\"https://dubailand.gov.ae/en/eservices/real-estate-project-status-landing/\",\"publisher\":\"Dubai Land Department\",\"type\":\"official\",\"anchor\":\"project-status\"}],\"featured\":true,\"service\":true,\"related\":[]}', '2026-12-24 06:55:30.437', NULL, 0, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `schema_migrations`
--

CREATE TABLE `schema_migrations` (
  `name` varchar(150) NOT NULL,
  `applied_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

--
-- Dumping data for table `schema_migrations`
--

INSERT INTO `schema_migrations` (`name`, `applied_at`) VALUES
('001_consultation_cases.sql', '2026-12-21 09:23:46'),
('002_named_accounts.sql', '2026-12-22 06:44:40'),
('003_case_management.sql', '2026-12-22 10:32:42'),
('004_sync_converted_case_service.sql', '2026-12-22 11:50:37'),
('005_editorial.sql', '2026-12-24 06:55:30'),
('006_editorial_sections.sql', '2026-12-24 12:22:32'),
('007_editorial_images.sql', '2026-12-29 08:20:56');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `accounts`
--
ALTER TABLE `accounts`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD KEY `accounts_role_active` (`role`,`active`);

--
-- Indexes for table `audit_events`
--
ALTER TABLE `audit_events`
  ADD PRIMARY KEY (`id`),
  ADD KEY `audit_created` (`created_at`),
  ADD KEY `audit_actor` (`actor_account_id`,`created_at`);

--
-- Indexes for table `cases`
--
ALTER TABLE `cases`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `reference` (`reference`),
  ADD UNIQUE KEY `consultation_id` (`consultation_id`),
  ADD KEY `case_assignee_status` (`assignee_account_id`,`status`,`updated_at`),
  ADD KEY `case_client_fk` (`client_id`);

--
-- Indexes for table `case_documents`
--
ALTER TABLE `case_documents`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `storage_key` (`storage_key`),
  ADD KEY `document_case_status` (`case_id`,`status`,`uploaded_at`),
  ADD KEY `document_uploader_fk` (`uploader_account_id`);

--
-- Indexes for table `case_events`
--
ALTER TABLE `case_events`
  ADD PRIMARY KEY (`id`),
  ADD KEY `case_event_order` (`case_id`,`created_at`,`id`);

--
-- Indexes for table `case_followups`
--
ALTER TABLE `case_followups`
  ADD PRIMARY KEY (`id`),
  ADD KEY `followup_scope_status` (`case_id`,`status`,`due_at`,`due_date`),
  ADD KEY `followup_owner_status` (`owner_account_id`,`status`,`due_at`,`due_date`);

--
-- Indexes for table `case_notes`
--
ALTER TABLE `case_notes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `note_case_history` (`case_id`,`status`,`created_at`),
  ADD KEY `note_author_fk` (`author_account_id`),
  ADD KEY `note_correction_fk` (`corrected_from_id`);

--
-- Indexes for table `case_proposals`
--
ALTER TABLE `case_proposals`
  ADD PRIMARY KEY (`id`),
  ADD KEY `proposal_case_status` (`case_id`,`status`,`updated_at`);

--
-- Indexes for table `case_proposal_milestones`
--
ALTER TABLE `case_proposal_milestones`
  ADD PRIMARY KEY (`id`),
  ADD KEY `proposal_milestone_history` (`proposal_id`,`created_at`),
  ADD KEY `proposal_milestone_version_fk` (`proposal_version_id`),
  ADD KEY `proposal_milestone_actor_fk` (`actor_account_id`);

--
-- Indexes for table `case_proposal_versions`
--
ALTER TABLE `case_proposal_versions`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `proposal_version_unique` (`proposal_id`,`version`),
  ADD KEY `proposal_version_creator_fk` (`created_by_account_id`),
  ADD KEY `proposal_version_approver_fk` (`approved_by_account_id`);

--
-- Indexes for table `clients`
--
ALTER TABLE `clients`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `client_normalized_email` (`normalized_email`),
  ADD UNIQUE KEY `client_normalized_phone` (`normalized_phone`),
  ADD KEY `client_name` (`full_name`);

--
-- Indexes for table `consultation_cases`
--
ALTER TABLE `consultation_cases`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `reference` (`reference`),
  ADD UNIQUE KEY `request_id` (`request_id`),
  ADD UNIQUE KEY `consultation_request_unique` (`request_id`),
  ADD UNIQUE KEY `consultation_converted_case_unique` (`converted_case_id`),
  ADD KEY `queue_status` (`status`,`priority`,`created_at`),
  ADD KEY `queue_service` (`service`,`created_at`),
  ADD KEY `consultation_assignee_account` (`assignee_account_id`,`status`,`created_at`),
  ADD KEY `consultation_converted_client_fk` (`converted_client_id`);

--
-- Indexes for table `editorial_audit`
--
ALTER TABLE `editorial_audit`
  ADD PRIMARY KEY (`item`,`version`),
  ADD KEY `actor` (`actor`);

--
-- Indexes for table `editorial_editors`
--
ALTER TABLE `editorial_editors`
  ADD PRIMARY KEY (`account_id`);

--
-- Indexes for table `editorial_images`
--
ALTER TABLE `editorial_images`
  ADD PRIMARY KEY (`name`),
  ADD KEY `uploaded_by` (`uploaded_by`),
  ADD KEY `editorial_image_upload` (`uploaded_at`);

--
-- Indexes for table `editorial_items`
--
ALTER TABLE `editorial_items`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_creation` (`creation_key`),
  ADD KEY `editorial_section` (`kind`,`id`);

--
-- Indexes for table `editorial_paths`
--
ALTER TABLE `editorial_paths`
  ADD PRIMARY KEY (`path`),
  ADD KEY `owner` (`owner`);

--
-- Indexes for table `editorial_revisions`
--
ALTER TABLE `editorial_revisions`
  ADD PRIMARY KEY (`item`,`version`),
  ADD KEY `visible_releases` (`cancelled`,`starts`,`ends`,`item`),
  ADD KEY `path_history` (`path`,`cancelled`,`starts`),
  ADD KEY `editorial_effective` (`item`,`cancelled`,`starts`,`version`);

--
-- Indexes for table `schema_migrations`
--
ALTER TABLE `schema_migrations`
  ADD PRIMARY KEY (`name`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `accounts`
--
ALTER TABLE `accounts`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `audit_events`
--
ALTER TABLE `audit_events`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=46;

--
-- AUTO_INCREMENT for table `cases`
--
ALTER TABLE `cases`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `case_documents`
--
ALTER TABLE `case_documents`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `case_events`
--
ALTER TABLE `case_events`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT for table `case_followups`
--
ALTER TABLE `case_followups`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `case_notes`
--
ALTER TABLE `case_notes`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `case_proposals`
--
ALTER TABLE `case_proposals`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `case_proposal_milestones`
--
ALTER TABLE `case_proposal_milestones`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `case_proposal_versions`
--
ALTER TABLE `case_proposal_versions`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `clients`
--
ALTER TABLE `clients`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `consultation_cases`
--
ALTER TABLE `consultation_cases`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `audit_events`
--
ALTER TABLE `audit_events`
  ADD CONSTRAINT `audit_actor_account_fk` FOREIGN KEY (`actor_account_id`) REFERENCES `accounts` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `cases`
--
ALTER TABLE `cases`
  ADD CONSTRAINT `case_assignee_fk` FOREIGN KEY (`assignee_account_id`) REFERENCES `accounts` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `case_client_fk` FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`),
  ADD CONSTRAINT `case_consultation_fk` FOREIGN KEY (`consultation_id`) REFERENCES `consultation_cases` (`id`);

--
-- Constraints for table `case_documents`
--
ALTER TABLE `case_documents`
  ADD CONSTRAINT `document_case_fk` FOREIGN KEY (`case_id`) REFERENCES `cases` (`id`),
  ADD CONSTRAINT `document_uploader_fk` FOREIGN KEY (`uploader_account_id`) REFERENCES `accounts` (`id`);

--
-- Constraints for table `case_events`
--
ALTER TABLE `case_events`
  ADD CONSTRAINT `case_event_case_fk` FOREIGN KEY (`case_id`) REFERENCES `consultation_cases` (`id`);

--
-- Constraints for table `case_followups`
--
ALTER TABLE `case_followups`
  ADD CONSTRAINT `followup_case_fk` FOREIGN KEY (`case_id`) REFERENCES `cases` (`id`),
  ADD CONSTRAINT `followup_owner_fk` FOREIGN KEY (`owner_account_id`) REFERENCES `accounts` (`id`);

--
-- Constraints for table `case_notes`
--
ALTER TABLE `case_notes`
  ADD CONSTRAINT `note_author_fk` FOREIGN KEY (`author_account_id`) REFERENCES `accounts` (`id`),
  ADD CONSTRAINT `note_case_fk` FOREIGN KEY (`case_id`) REFERENCES `cases` (`id`),
  ADD CONSTRAINT `note_correction_fk` FOREIGN KEY (`corrected_from_id`) REFERENCES `case_notes` (`id`);

--
-- Constraints for table `case_proposals`
--
ALTER TABLE `case_proposals`
  ADD CONSTRAINT `proposal_case_fk` FOREIGN KEY (`case_id`) REFERENCES `cases` (`id`);

--
-- Constraints for table `case_proposal_milestones`
--
ALTER TABLE `case_proposal_milestones`
  ADD CONSTRAINT `proposal_milestone_actor_fk` FOREIGN KEY (`actor_account_id`) REFERENCES `accounts` (`id`),
  ADD CONSTRAINT `proposal_milestone_proposal_fk` FOREIGN KEY (`proposal_id`) REFERENCES `case_proposals` (`id`),
  ADD CONSTRAINT `proposal_milestone_version_fk` FOREIGN KEY (`proposal_version_id`) REFERENCES `case_proposal_versions` (`id`);

--
-- Constraints for table `case_proposal_versions`
--
ALTER TABLE `case_proposal_versions`
  ADD CONSTRAINT `proposal_version_approver_fk` FOREIGN KEY (`approved_by_account_id`) REFERENCES `accounts` (`id`),
  ADD CONSTRAINT `proposal_version_creator_fk` FOREIGN KEY (`created_by_account_id`) REFERENCES `accounts` (`id`),
  ADD CONSTRAINT `proposal_version_proposal_fk` FOREIGN KEY (`proposal_id`) REFERENCES `case_proposals` (`id`);

--
-- Constraints for table `consultation_cases`
--
ALTER TABLE `consultation_cases`
  ADD CONSTRAINT `consultation_assignee_account_fk` FOREIGN KEY (`assignee_account_id`) REFERENCES `accounts` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `consultation_converted_case_fk` FOREIGN KEY (`converted_case_id`) REFERENCES `cases` (`id`),
  ADD CONSTRAINT `consultation_converted_client_fk` FOREIGN KEY (`converted_client_id`) REFERENCES `clients` (`id`);

--
-- Constraints for table `editorial_audit`
--
ALTER TABLE `editorial_audit`
  ADD CONSTRAINT `editorial_audit_ibfk_1` FOREIGN KEY (`item`) REFERENCES `editorial_items` (`id`),
  ADD CONSTRAINT `editorial_audit_ibfk_2` FOREIGN KEY (`actor`) REFERENCES `accounts` (`id`);

--
-- Constraints for table `editorial_editors`
--
ALTER TABLE `editorial_editors`
  ADD CONSTRAINT `editorial_editors_ibfk_1` FOREIGN KEY (`account_id`) REFERENCES `accounts` (`id`);

--
-- Constraints for table `editorial_images`
--
ALTER TABLE `editorial_images`
  ADD CONSTRAINT `editorial_images_ibfk_1` FOREIGN KEY (`uploaded_by`) REFERENCES `accounts` (`id`);

--
-- Constraints for table `editorial_paths`
--
ALTER TABLE `editorial_paths`
  ADD CONSTRAINT `editorial_paths_ibfk_1` FOREIGN KEY (`owner`) REFERENCES `editorial_items` (`id`);

--
-- Constraints for table `editorial_revisions`
--
ALTER TABLE `editorial_revisions`
  ADD CONSTRAINT `editorial_revisions_ibfk_1` FOREIGN KEY (`item`) REFERENCES `editorial_items` (`id`),
  ADD CONSTRAINT `editorial_revisions_ibfk_2` FOREIGN KEY (`path`) REFERENCES `editorial_paths` (`path`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

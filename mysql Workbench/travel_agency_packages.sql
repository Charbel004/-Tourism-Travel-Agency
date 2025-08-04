-- MySQL dump 10.13  Distrib 8.0.41, for Win64 (x86_64)
--
-- Host: localhost    Database: travel_agency
-- ------------------------------------------------------
-- Server version	8.0.41

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `packages`
--

DROP TABLE IF EXISTS `packages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `packages` (
  `Package_id` int NOT NULL AUTO_INCREMENT,
  `Package_image` varchar(255) NOT NULL,
  `Package_destination` varchar(255) NOT NULL,
  `Package_duration` varchar(255) NOT NULL,
  `Package_persons` varchar(255) NOT NULL,
  `Package_description` varchar(255) NOT NULL,
  `Package_link` varchar(255) NOT NULL,
  `Package_price` varchar(255) NOT NULL,
  PRIMARY KEY (`Package_id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `packages`
--

LOCK TABLES `packages` WRITE;
/*!40000 ALTER TABLE `packages` DISABLE KEYS */;
INSERT INTO `packages` VALUES (1,'assets/img/package-1.jpg','Thailand','3 days','2 Person','A land of golden temples, pristine beaches, and rich cultural heritage waiting to be explored.','Thailand','$149.00'),(2,'assets/img/package-2.jpg','Indonesia','3 days','2 Person','A paradise of breathtaking islands, ancient temples, and rich traditions.','Indonesia','$139.00'),(3,'assets/img/package-3.jpg','Malaysia','3 days','4 Person','A vibrant blend of modern cities, lush rainforests, and diverse cultural heritage.','Malaysia','$189.00'),(4,'assets/img/taiwan3.jpeg','Taiwan','3 days','2 Person','A land of misty mountains, vibrant night markets, and a harmonious blend of tradition and modernity waiting to be discovered.','Taiwan','$165.00'),(5,'assets/img/china2.jpg','China','3 days','4 Person','A land of ancient wonders, majestic landscapes, and timeless traditions that tell stories of a rich and enduring past.','China','$210.00'),(6,'assets/img/viet5.jpg','Vietnam','3 days','2 Person','A land of emerald rice fields, bustling markets, and serene bays that capture the heart of its vibrant culture.','Vietnam','$115.00');
/*!40000 ALTER TABLE `packages` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-02-02 14:20:27

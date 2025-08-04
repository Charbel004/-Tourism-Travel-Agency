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
-- Table structure for table `booking`
--

DROP TABLE IF EXISTS `booking`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `booking` (
  `Book_id` int NOT NULL AUTO_INCREMENT,
  `Book_date` varchar(45) NOT NULL,
  `Card_number` varchar(45) NOT NULL,
  `Expiry_date` varchar(45) NOT NULL,
  `Cvv` varchar(45) NOT NULL,
  `CardHolder_name` varchar(45) NOT NULL,
  `User_id_booking` int NOT NULL,
  `Package_id_booking` int NOT NULL,
  `Is_reviewed` tinyint(1) NOT NULL DEFAULT '0',
  `Review_description` varchar(255) NOT NULL DEFAULT '',
  `Review_rating` tinyint DEFAULT NULL,
  PRIMARY KEY (`Book_id`),
  KEY `User_id_booking_idx` (`User_id_booking`),
  KEY `Package_id_booking_idx` (`Package_id_booking`),
  CONSTRAINT `Package_id_booking` FOREIGN KEY (`Package_id_booking`) REFERENCES `packages` (`Package_id`),
  CONSTRAINT `User_id_booking` FOREIGN KEY (`User_id_booking`) REFERENCES `user` (`User_id`),
  CONSTRAINT `booking_chk_1` CHECK (((`Review_rating` is null) or (`Review_rating` between 1 and 5)))
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `booking`
--

LOCK TABLES `booking` WRITE;
/*!40000 ALTER TABLE `booking` DISABLE KEYS */;
INSERT INTO `booking` VALUES (2,'2025-01-31 05:42:27','1231414414212144','12/12','123','qwe',2,1,1,'Great experience, excellent service. Enjoyed my stay alot!!!',5),(5,'2025-01-31 23:11:42','1324265425572725','12/12','123','qwe',2,1,1,'Thailand was amazing. This package is my to go during my next vacation!!!',4),(6,'2025-01-31 23:17:31','1342311414321522','12/12','123','qwe',2,5,1,'Great country! Loved the flight service. Mediocre food and accomodation.',3),(9,'2025-02-01 17:29:41','1232313121323112','11/11','123','qwe',2,6,0,'',NULL);
/*!40000 ALTER TABLE `booking` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-02-02 14:20:28

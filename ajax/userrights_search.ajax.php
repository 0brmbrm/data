<?php

require_once('../controllers/userrights.controller.php');
require_once('../models/userrights.model.php');    

class UserRightsInformation{
    public $empid;
    public function getUserRights(){
        $empid = $this->empid;
        $answer = (new ModelUserRights)->mdlGetUserCredentials($empid);
        echo json_encode($answer);
    }
}

if (isset($_POST["empid"])){
    $searchUser = new UserRightsInformation();
    $searchUser -> empid = $_POST["empid"];
    $searchUser -> getUserRights();
}